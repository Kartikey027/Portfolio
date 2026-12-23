import { email, github, linkedin, leetcode } from "./projects";
export const socials = [
  ["GitHub", github],
  ["LinkedIn", linkedin],
  ["LeetCode", leetcode],
  ["Email", "mailto:" + email],
];
export const profile = [
  ["Name", "Kartikey Saxena"],
  ["Role", "Java Backend Developer"],
  ["Location", "Bareilly, India"],
  ["Education", "B.Tech CSE · SMVDU ’27"],
];

export const profileLength = profile.reduce(
  (n, [label, value]) => n + label.length + value.length,
  0,
);
export const socialLength = socials.reduce((n, [label]) => n + label.length, 0);
export const profileStart = "whoami".length + 1;
export const socialCommandStart = profileStart + profileLength + 1;
export const socialStart = socialCommandStart + "cat socials".length + 1;
export const end = socialStart + socialLength + 1;

export function delay(step) {
  if (
    [
      0,
      profileStart - 1,
      socialCommandStart - 1,
      socialStart - 1,
      end - 1,
    ].includes(step)
  )
    return 180;
  if (step < profileStart || (step >= socialCommandStart && step < socialStart))
    return 55;
  return step < socialCommandStart ? 19 : 33;
}
