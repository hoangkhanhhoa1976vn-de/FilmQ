import { FaCrown, FaHandSparkles, FaImages } from "react-icons/fa";
import { MdScreenshotMonitor } from "react-icons/md";

export const LISTMENU = [
    {
      icon : <FaImages />,
      title : "Media Management",
      subMenu : [
         {
            name : "Movies",
            path : "/movies"
         },
         {
            name : "Episodes",
            path : "/episodes"
         },{
            name : "Sections",
            path : "/sections"
         },

      ]
    },
    {
      icon : <FaCrown />
,
      title : "Vip",
      subMenu : [
         {
            name : "Packages",
            path : "/packages"
         },
         {
            name : "Features",
            path : "/features"
         },{
            name : "Plans",
            path : "/plans"
         },

      ]
    },
    {
      icon : <FaHandSparkles />,
      title : "MetaData",
      subMenu : [
         {
            name : "Categories",
            path : "/categories"
         },
         {
            name : "Movie type",
            path : "/movietype"
         },{
            name : "Countries",
            path : "/countries"
         },

      ]
    },
    {
      icon : <MdScreenshotMonitor />,
      title : "Cast&Crew",
      subMenu : [
         {
            name : "Authors",
            path : "/authors"
         },
         {
            name : "Characters",
            path : "/characters"
         },{
            name : "Actors",
            path : "/actors"
         },

      ]
    },

];
export const  countries = [
    "Vietnam",
    "Japan",
    "South Korea",
    "China",
    "Thailand",
    "Singapore",
    "Malaysia",
    "Indonesia",
    "United States",
    "United Kingdom",
    "France",
    "Germany",
    "Italy",
    "Spain",
    "Australia",
    "Canada",
    "Brazil",
    "India",
    "Russia",
    "Mexico"
];
export const ROLES = {
   ADMIN: 'admin',        // Quản trị viên cấp cao
   MODERATOR: 'moderator', // Quản trị viên cấp trung (người kiểm duyệt)
   USER: 'user',          // Người dùng thông thường
};