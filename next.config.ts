import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  outputFileTracingRoot: process.cwd(),
  experimental: { cpus: 3 },
  async redirects() {
    return [
      ...["privacy-and-policy","refund-policy","terms-and-conditions","disclaimer"].map(path => ({
        source: "/" + path, destination: "https://www.nurospark.com/" + path, permanent: false,
      })),
      {source:"/index.html",destination:"/",permanent:true},
      {source:"/counselling",destination:"/counsellors",permanent:false},
      {source:"/eligibility-test",destination:"/nurospark-eligibility-test",permanent:false},
    ];
  },
};
export default config;