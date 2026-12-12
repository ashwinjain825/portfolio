export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  url: string;
  category: "professional" | "coding" | "social";
}

export const socialLinks: SocialLinkItem[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@ashwinjain825",
    url: "https://github.com/ashwinjain825",
    category: "professional",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/ashwinjain825",
    url: "https://www.linkedin.com/in/ashwinjain825/",
    category: "professional",
  },
  {
    id: "pypi",
    label: "PyPI",
    handle: "user/ashwinjain825",
    url: "https://pypi.org/user/ashwinjain825/",
    category: "professional",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    handle: "u/ashwinjain8253",
    url: "https://leetcode.com/u/ashwinjain8253/",
    category: "coding",
  },
  {
    id: "codechef",
    label: "CodeChef",
    handle: "ashwinjain825",
    url: "https://www.codechef.com/users/ashwinjain825",
    category: "coding",
  },
  {
    id: "codeforces",
    label: "Codeforces",
    handle: "ashwinjain825",
    url: "https://codeforces.com/profile/ashwinjain825",
    category: "coding",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@ashwinjai.n",
    url: "https://www.instagram.com/ashwinjai.n/",
    category: "social",
  },
  {
    id: "email",
    label: "Email",
    handle: "ashwinjain825@gmail.com",
    url: "mailto:ashwinjain825@gmail.com",
    category: "professional",
  },
];
