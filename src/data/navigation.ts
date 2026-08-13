export interface NavigationItem {
  label: string;
  path?: string;
  children?: NavigationItem[];
}

export const navigation: NavigationItem[] = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Organization",
    children: [
      {
        label: "History",
        path: "/organization/history",
      },
      {
        label: "Ideology",
        path: "/organization/ideology",
      },
      {
        label: "Philosophy",
        path: "/organization/philosophy",
      },
      {
        label: "Legacy",
        path: "/organization/legacy",
      },
      {
        label: "Values",
        path: "/organization/values",
      },
      {
        label: "Objective and Methodology",
        path: "/organization/objective-and-methodology",
      },
      {
        label: "Constitution",
        path: "/organization/constitution",
      },
    ],
  },
  {
    label: "Leadership",
    children: [
      {
        label: "State Leadership",
        path: "/leadership/state-leadership",
      },
      {
        label: "State Advisory Council",
        path: "/leadership/state-advisory-council",
      },
      {
        label: "Department Secretaries",
        path: "/leadership/department-secretaries",
      },
      {
        label: "Local Leadership",
        path: "/leadership/local-leadership",
      },
    ],
  },
  {
    label: "Media",
    children: [
      {
        label: "Press Releases",
        path: "/media/press-releases",
      },
      {
        label: "Zonal Activities",
        path: "/media/zonal-activities",
      },
      {
        label: "Videos",
        path: "/media/videos",
      },
      {
        label: "Media Coverage",
        path: "/media/media-coverage",
      },
    ],
  },
  {
    label: "Publications",
    children: [
      {
        label: "Shodhan",
        path: "/publications/shodhan",
      },
      {
        label: "Nishan-E-Raah",
        path: "/publications/nishan-e-raah",
      },
    ],
  },
  {
    label: "Contact",
    path: "/contact",
  },
];