import { Octokit } from "@octokit/rest";
import { retry } from "@octokit/plugin-retry";
import env from "../../env";


const octokitWithRetry = Octokit.plugin(retry);

const octokit = new octokitWithRetry({
  auth: env?.GITHUB_TOKEN,
  userAgent: "build-n-public-app v1.0.0",
  request: {
    fetch: fetch,
  },
})
// const octokit = new Octokit({
//   auth: env?.GITHUB_TOKEN,
//   userAgent: "build-n-public-app v1.0.0",
// });

export default octokit;
