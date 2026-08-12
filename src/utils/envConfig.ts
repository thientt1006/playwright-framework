const ENV_URL = {
  DEV: "https://www.saucedemo.com/",
  QA: "https://www.saucedemo.com/",
  STAGE: "https://www.saucedemo.com/",
  PROD: "https://www.saucedemo.com/",
} as const;

const ENV = (process.env.ENV as keyof typeof ENV_URL) || "PROD";

export const BASE_URL = (ENV_URL as any)[ENV];
export const USERNAME = "standard_user";
export const PASSWORD = "secret_sauce";
export const filePath = "C:/Users/HP/Downloads/";
