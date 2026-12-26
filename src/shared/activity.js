// The same static snapshot supplies the heatmap and all profile references.
export const { github, leetcode, repositories = [] } = JSON.parse(document.getElementById("activityData").textContent);
