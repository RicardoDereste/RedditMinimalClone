export const API_ROOT = "/api";

export const getSubredditPosts = async (subreddit) => {
  const response = await fetch(`${API_ROOT}/${subreddit}.json`);
  if (!response.ok) {
    throw new Error(`Request failed with status: ${response.status}`);
  }
  const json = await response.json();
  return json.data.children.map((post) => post.data);
};

export const getSubreddits = async () => {
  const response = await fetch(`${API_ROOT}/subreddits.json`);
  if (!response.ok) {
    throw new Error(`Request failed with status: ${response.status}`);
  }
  const json = await response.json();
  return json.data.children.map((subreddit) => subreddit.data);
};

export const getPostComments = async (permalink) => {
  const response = await fetch(`${API_ROOT}${permalink}.json`);
  if (!response.ok) {
    throw new Error(`Request failed with status: ${response.status}`);
  }
  const json = await response.json();
  return json[1].data.children.map((subreddit) => subreddit.data);
};
