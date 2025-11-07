import type { Octokit } from "@octokit/rest";
import { extraNumber } from "../utils/index";
import AppError from "../errors/appError";

type DaysString = `${number}d`


class GithubService {
  private octokit: Octokit;

  constructor(octokit: Octokit) {
    this.octokit = octokit;
  }


  async getCommit(owner: string, repo: string, ref: string) {
    try {
      const { data: commit } = await this.octokit.rest.repos.getCommit({
        owner,
        repo,
        ref,
      });


      console.log('commit:', commit);

      return commit;
    } catch (error) {
      if (error instanceof AppError) {
        throw new AppError(`Failed to get commit ${ref}: ${error.message}`, 500);
      }
    }
  }




  async getCommits(owner: string, repo: string, since: DaysString = '30d', per_page = 10) {


    const today = new Date();
    const sinceDAte = new Date(new Date().setDate(today.getDate() + extraNumber(since))).toISOString()


    try {
      const { data: commits } = await this.octokit.rest.repos.listCommits({
        owner,
        repo,
        since: sinceDAte,
        per_page,
      });

      console.log(commits, 'commits');
      return commits;
    } catch (error) {
      if (error instanceof AppError) {
        throw new AppError(`Failed to get commits: ${error.message}`, 500);
      }
    }
  }


  async getDetailedCommits(owner: string, repo: string, commitCount = 10) {

    // First get the list of commits
    const basicCommits = await this.getCommits(owner, repo, '30d', commitCount);

    if (!basicCommits) {
      throw new AppError('No commits found', 404);
    }

    // Then get detailed info for each commit
    const detailedCommits = await Promise.all(
      basicCommits.map(async (commit) => {
        const detailedCommit = await this.getCommit(owner, repo, commit.sha);
        return detailedCommit;
      })
    );


    console.log(detailedCommits, 'detailed commit');

    return detailedCommits;



  }

  async getRateLimit() {
    const { data: rateLimit } = await this.octokit.rest.rateLimit.get();

    console.log(rateLimit.resources.core, 'rateLimit');
    return rateLimit.resources.core;
  }

}


export { GithubService };


export default GithubService;
