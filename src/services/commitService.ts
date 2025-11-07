import octokit from "../config/octokit";
import asyncHandler from "../middleware/asyncHandler";
import GithubService from "./githubService";



const githubService = new GithubService(octokit);

https://github.com/toeyeen/pomofocus

// githubService.getCommit('toeyeen', 'game-hub', 'heads/master')
// toeyeen/simple-crud
// githubService.getDetailedCommits('toeyeen', 'pomofocus', 10)
// githubService.getCommits('toeyeen', 'pomofocus', '30d', 5)
githubService.getCommit('toeyeen', 'pomofocus', 'heads/master')

function analyzeSingleCommit(owner: string, repo: string, ref: string) {
  return asyncHandler(async () => {
    const commit = await githubService.getCommit(owner, repo, ref);
    return commit;
  });
}


function getFullAnalysis() {
  const commit = githubService.getCommit('toeyeen', 'pomofocus', 'heads/master')

}



// toeyeen/game-hub
// analyzeSingleCommit('toeyeen', 'game-hub', 'heads/master')
