// Application configuration
export interface AppConfig {
  port: number;
  environment: 'development' | 'production' | 'test';
  database?: {
    url: string;
    type: string;
  };
  api?: {
    baseUrl: string;
    timeout: number;
  };
}

export const config: AppConfig = {
  port: parseInt(process.env.PORT || '3000'),
  environment: (process.env.NODE_ENV as AppConfig['environment']) || 'development',
  database: {
    url: process.env.DATABASE_URL || '',
    type: process.env.DATABASE_TYPE || 'sqlite'
  },
  api: {
    baseUrl: process.env.API_BASE_URL || '/api',
    timeout: parseInt(process.env.API_TIMEOUT || '5000')
  }
};