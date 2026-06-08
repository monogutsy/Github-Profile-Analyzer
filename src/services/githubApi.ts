import axios from 'axios';
import { GitHubUser, GitHubRepository } from '../types';

const GITHUB_API_URL = 'https://api.github.com';


export const githubClient = axios.create({
  baseURL: GITHUB_API_URL,
  headers: {
    Accept: 'application/vnd.github.v3+json',
  },
});


const token = import.meta.env.VITE_GITHUB_TOKEN;
if (token) {
  githubClient.defaults.headers.common['Authorization'] = `token ${token}`;
}


export const setGitHubToken = (userToken: string | null) => {
  if (userToken) {
    githubClient.defaults.headers.common['Authorization'] = `token ${userToken}`;
    localStorage.setItem('gh_insights_token', userToken);
  } else {
    delete githubClient.defaults.headers.common['Authorization'];
    localStorage.removeItem('gh_insights_token');

    if (token) {
      githubClient.defaults.headers.common['Authorization'] = `token ${token}`;
    }
  }
};


const storedToken = localStorage.getItem('gh_insights_token');
if (storedToken) {
  githubClient.defaults.headers.common['Authorization'] = `token ${storedToken}`;
}

export const githubApi = {
  async fetchUser(username: string): Promise<GitHubUser> {
    const { data } = await githubClient.get<GitHubUser>(`/users/${encodeURIComponent(username)}`);
    return data;
  },

  async fetchRepos(username: string): Promise<GitHubRepository[]> {

    const { data } = await githubClient.get<GitHubRepository[]>(
      `/users/${encodeURIComponent(username)}/repos`,
      {
        params: {
          per_page: 100,
          sort: 'updated',
        },
      }
    );
    return data;
  },
};
