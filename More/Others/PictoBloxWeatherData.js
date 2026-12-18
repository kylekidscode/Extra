(function (Scratch) {
    'use strict';

    const BlockType = Scratch.BlockType;
    const ArgumentType = Scratch.ArgumentType;

    const weatherIcon = 'data:image/svg+xml;base64,' + btoa(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
        '<circle cx="23" cy="9" r="6" fill="#FFD52A"/>' +
        '<path d="M7 25a7 7 0 0 1-1-14 10 10 0 0 1 19 3 6 6 0 0 1 0 11Z" fill="#fff"/>' +
        '</svg>'
    );

    class WeatherData {
        constructor() {
            this.latitude = 23.02;
            this.longitude = 72.57;

            this.weatherAPI = '';
            this.data = null;
            this.cityName = '';

            this.loading = false;
            this.lastError = '';
        }

        getInfo() {
            return {
                id: 'weatherData',
                name: 'Weather Data',
                color1: '#FF5500',
                color2: '#E84900',
                color3: '#FF8844',
                menuIconURI: weatherIcon,
                blockIconURI: weatherIcon,

                blocks: [
                    {
                        opcode: 'getWeather',
                        blockType: BlockType.COMMAND,
                        text: 'get weather data for lat [LAT] & lon [LON]',
                        arguments: {
                            LAT: {
                                type: ArgumentType.NUMBER,
                                defaultValue: 23.02
                            },
                            LON: {
                                type: ArgumentType.NUMBER,
                                defaultValue: 72.57
                            }
                        }
                    },

                    {
                        opcode: 'temperature',
                        blockType: BlockType.REPORTER,
                        text: 'temperature [UNIT] data',
                        arguments: {
                            UNIT: {
                                type: ArgumentType.STRING,
                                menu: 'temperatureUnits'
                            }
                        }
                    },

                    {
                        opcode: 'pressure',
                        blockType: BlockType.REPORTER,
                        text: 'pressure (hPa)'
                    },

                    {
                        opcode: 'humidity',
                        blockType: BlockType.REPORTER,
                        text: 'humidity (%)'
                    },

                    {
                        opcode: 'wind',
                        blockType: BlockType.REPORTER,
                        text: 'wind [UNIT]',
                        arguments: {
                            UNIT: {
                                type: ArgumentType.STRING,
                                menu: 'windUnits'
                            }
                        }
                    },

                    {
                        opcode: 'coordinate',
                        blockType: BlockType.REPORTER,
                        text: 'coordinate [TYPE]',
                        arguments: {
                            TYPE: {
                                type: ArgumentType.STRING,
                                menu: 'coordinates'
                            }
                        }
                    },

                    {
                        opcode: 'sunTime',
                        blockType: BlockType.REPORTER,
                        text: '[TYPE] time',
                        arguments: {
                            TYPE: {
                                type: ArgumentType.STRING,
                                menu: 'sunTimes'
                            }
                        }
                    },

                    {
                        opcode: 'weather',
                        blockType: BlockType.REPORTER,
                        text: 'weather'
                    },

                    {
                        opcode: 'city',
                        blockType: BlockType.REPORTER,
                        text: 'city'
                    },

                    '---',

                    {
                        opcode: 'setWeatherAPI',
                        blockType: BlockType.COMMAND,
                        text: 'set Weather API to [API]',
                        arguments: {
                            API: {
                                type: ArgumentType.STRING,
                                defaultValue: 'your API URL'
                            }
                        }
                    },

                    {
                        opcode: 'resetWeatherAPI',
                        blockType: BlockType.COMMAND,
                        text: 'use default Weather API'
                    }
                ],

                menus: {
                    temperatureUnits: {
                        acceptReporters: false,
                        items: [
                            { text: 'in Celsius', value: 'celsius' },
                            { text: 'in Fahrenheit', value: 'fahrenheit' }
                        ]
                    },

                    windUnits: {
                        acceptReporters: false,
                        items: [
                            { text: 'speed (m/s)', value: 'ms' },
                            { text: 'speed (km/h)', value: 'kmh' },
                            { text: 'speed (mph)', value: 'mph' }
                        ]
                    },

                    coordinates: {
                        acceptReporters: false,
                        items: [
                            { text: 'latitude', value: 'latitude' },
                            { text: 'longitude', value: 'longitude' }
                        ]
                    },

                    sunTimes: {
                        acceptReporters: false,
                        items: [
                            { text: 'sunrise', value: 'sunrise' },
                            { text: 'sunset', value: 'sunset' }
                        ]
                    }
                }
            };
        }

        async getWeather(args) {
            const lat = Number(args.LAT);
            const lon = Number(args.LON);

            if (!Number.isFinite(lat) || !Number.isFinite(lon) ||
                lat < -90 || lat > 90 ||
                lon < -180 || lon > 180) {
                this.lastError = 'Invalid coordinates';
                return;
            }

            this.latitude = lat;
            this.longitude = lon;
            this.loading = true;
            this.lastError = '';

            try {
                let url;

                if (this.weatherAPI.trim()) {
                    url = this.weatherAPI
                        .replaceAll('{lat}', encodeURIComponent(lat))
                        .replaceAll('{lon}', encodeURIComponent(lon));
                } else {
                    const params = new URLSearchParams({
                        latitude: lat,
                        longitude: lon,
                        current: [
                            'temperature_2m',
                            'relative_humidity_2m',
                            'pressure_msl',
                            'wind_speed_10m',
                            'weather_code'
                        ].join(','),
                        daily: 'sunrise,sunset',
                        timezone: 'auto',
                        forecast_days: '1'
                    });

                    url = 'https://api.open-meteo.com/v1/forecast?' +
                        params.toString();
                }

                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error('Weather API returned ' + response.status);
                }

                const result = await response.json();

                // Open-Meteo format
                if (result.current) {
                    const current = result.current;

                    this.data = {
                        temperature: current.temperature_2m,
                        humidity: current.relative_humidity_2m,
                        pressure: current.pressure_msl,
                        wind: current.wind_speed_10m,
                        weatherCode: current.weather_code,
                        sunrise: result.daily?.sunrise?.[0] || '',
                        sunset: result.daily?.sunset?.[0] || ''
                    };
                }

                // OpenWeatherMap format
                else if (result.main) {
                    this.data = {
                        temperature: result.main.temp,
                        humidity: result.main.humidity,
                        pressure: result.main.pressure,
                        wind: result.wind?.speed,
                        weatherCode: result.weather?.[0]?.id,
                        sunrise: result.sys?.sunrise
                            ? new Date(result.sys.sunrise * 1000).toISOString()
                            : '',
                        sunset: result.sys?.sunset
                            ? new Date(result.sys.sunset * 1000).toISOString()
                            : ''
                    };
                }

                // Generic API format
                else {
                    const current = result.current || result;

                    this.data = {
                        temperature: current.temperature ?? current.temp ?? 0,
                        humidity: current.humidity ?? 0,
                        pressure: current.pressure ?? 0,
                        wind: current.wind_speed ?? current.wind ?? 0,
                        weatherCode: current.weather_code ?? current.description ?? '',
                        sunrise: current.sunrise ?? '',
                        sunset: current.sunset ?? ''
                    };
                }

                await this.getCity();

            } catch (error) {
                this.lastError = String(error.message || error);
                console.error('[Weather Data]', error);
            } finally {
                this.loading = false;
            }
        }

        async getCity() {
            try {
                const url =
                    'https://api.bigdatacloud.net/data/reverse-geocode-client?' +
                    'latitude=' + this.latitude +
                    '&longitude=' + this.longitude +
                    '&localityLanguage=en';

                const response = await fetch(url);

                if (!response.ok) return;

                const result = await response.json();

                this.cityName =
                    result.city ||
                    result.locality ||
                    result.principalSubdivision ||
                    'Unknown';
            } catch (error) {
                this.cityName = 'Unknown';
            }
        }

        setWeatherAPI(args) {
            const url = String(args.API || '').trim();

            if (!url) return;

            try {
                const parsed = new URL(url);

                if (parsed.protocol !== 'https:') {
                    throw new Error('HTTPS is required');
                }

                this.weatherAPI = url;
                this.data = null;
                this.lastError = '';
            } catch (error) {
                this.lastError = 'Invalid API URL. Use HTTPS.';
            }
        }

        resetWeatherAPI() {
            this.weatherAPI = '';
            this.data = null;
            this.lastError = '';
        }

        temperature(args) {
            if (!this.data) return 0;

            const temperature = Number(this.data.temperature) || 0;

            if (args.UNIT === 'fahrenheit') {
                return Number((temperature * 9 / 5 + 32).toFixed(2));
            }

            return temperature;
        }

        pressure() {
            return this.data?.pressure ?? 0;
        }

        humidity() {
            return this.data?.humidity ?? 0;
        }

        wind(args) {
            if (!this.data) return 0;

            const speed = Number(this.data.wind) || 0;

            switch (args.UNIT) {
                case 'kmh':
                    return Number((speed * 3.6).toFixed(2));

                case 'mph':
                    return Number((speed * 2.23694).toFixed(2));

                default:
                    return speed;
            }
        }

        coordinate(args) {
            if (args.TYPE === 'longitude') {
                return this.longitude;
            }

            return this.latitude;
        }

        sunTime(args) {
            if (!this.data) return '';

            const value = args.TYPE === 'sunset'
                ? this.data.sunset
                : this.data.sunrise;

            if (!value) return '';

            // OpenWeatherMap timestamps are Unix seconds.
            if (typeof value === 'number') {
                return new Date(value * 1000).toLocaleTimeString();
            }

            const date = new Date(value);

            if (Number.isNaN(date.getTime())) return String(value);

            return date.toLocaleTimeString();
        }

        weather() {
            if (!this.data) return 'No weather data';

            const descriptions = {
                0: 'Clear sky',
                1: 'Mainly clear',
                2: 'Partly cloudy',
                3: 'Overcast',
                45: 'Fog',
                48: 'Depositing rime fog',
                51: 'Light drizzle',
                53: 'Moderate drizzle',
                55: 'Dense drizzle',
                61: 'Slight rain',
                63: 'Moderate rain',
                65: 'Heavy rain',
                71: 'Slight snow',
                73: 'Moderate snow',
                75: 'Heavy snow',
                80: 'Rain showers',
                81: 'Moderate rain showers',
                82: 'Violent rain showers',
                95: 'Thunderstorm',
                96: 'Thunderstorm with hail',
                99: 'Heavy thunderstorm'
            };

            const code = this.data.weatherCode;

            if (typeof code === 'number' || typeof code === 'string') {
                return descriptions[code] || String(code);
            }

            return String(code || 'Unknown');
        }

        city() {
            return this.cityName || 'Unknown';
        }
    }

    Scratch.extensions.register(new WeatherData());

})(Scratch);
