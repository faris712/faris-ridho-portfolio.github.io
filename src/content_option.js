const logotext = "FARIS";
const meta = {
    title: "Muhammad Faris Ridho",
    description: "I’m Muhammad Faris Ridho, data scientist, and also marine ecologist.",
};

const introdata = {
    title: "Hello! I’m Faris",
    animated: {
        first: "I love data",
        second: "I love ocean",
        third: "I love to travel",
    },
    description: "I am a data scientist with a background in pharmacy and passion for marine ecology.",
    your_img_url: require("./assets/images/my_photo.jpg"),
};

const dataabout = {
    title: "About Me",
    aboutme: "I graduated with a bachelor's degree in pharmacy from Institut Teknologi Bandung. I studied how to be a data scientist in Purwadhika and have experience in data analysis and machine learning. I also have a passion for marine ecology and would like to contribute to marine conservation.",
};
const worktimeline = [{
    jobtitle: "Data Science and Machine Learning",
    where: "Purwadhika Digital Technology School",
    date: "2025 - 2026",
},
{
    jobtitle: "Bachelor in Pharmaceutical Science and Technology",
    where: "Institut Teknologi Bandung",
    date: "2018 - 2025",
}
];

const skills = [{
    name: "Python",
    value: 70,
},
{
    name: "Tableau",
    value: 70,
},
{
    name: "Streamlit",
    value: 40,
},
{
    name: "Biology Pharmacy",
    value: 70,
},
{
    name: "English",
    value: 85,
},
{
    name: "Japanese",
    value: 55,
}
];

const achievements = [{
    title: "Bank Marketing Campaign Claim Prediction",
    description: "Created a machine learning model to predict claim rates for bank marketing campaigns for Purwadhika Final Project.",
}
];

const dataportfolio = [{
    img: require("./assets/images/purwadhika_capstone1.png"),
    description: "Simple CLI CRUD application for managing store product inventory and sales records.",
    link: "https://github.com/faris712/Purwadhika-Capstone-Project-1",
},
{
    img: require("./assets/images/purwadhika_capstone2.png"),
    description: "SaaS Sales Performance Analysis",
    links: [
        { title: "GitHub", url: "https://github.com/faris712/Purwadhika-Capstone-Project-2" },
        { title: "Tableau Dashboard", url: "https://public.tableau.com/views/CapstoneProject2-SaaSSales/ExecutivePerformanceOverview" }
    ]
},
{
    img: require("./assets/images/purwadhika_capstone3.png"),
    description: "Travel Insurance Claim Prediction using Machine Learning",
    link: "https://github.com/faris712/Purwadhika-Capstone-Project-3",
},
{
    img: require("./assets/images/purwadhika_final_project.png"),
    description: "Bank Marketing Campaign Deposit Subscription Prediction using Machine Learning",
    links: [
        { title: "GitHub", url: "https://github.com/faris712/Purwadhika-Final-Project-Bank-Marketing-Campaign" },
        { title: "Streamlit", url: "https://jcdsi-02-02-alpha-final-project-bank-marketing-campaign.streamlit.app/" }
    ]
}];

const contactConfig = {
    YOUR_EMAIL: "fariskhaldun@gmail.com",
    YOUR_FONE: "(+62)811-1738-921",
    description: "Feel free to reach me out!",
    // creat an emailjs.com account 
    // check out this tutorial https://www.emailjs.com/docs/examples/reactjs/
    YOUR_SERVICE_ID: "service_r90blgp",
    YOUR_TEMPLATE_ID: "template_ytxfbmf",
    YOUR_USER_ID: "Rujs_g8ZYXlHujKvf",
};

const socialprofils = {
    github: "https://github.com/faris712",
    linkedin: "https://www.linkedin.com/in/muhammad-faris-ridho-121338140",
};
export {
    meta,
    dataabout,
    dataportfolio,
    worktimeline,
    skills,
    achievements,
    introdata,
    contactConfig,
    socialprofils,
    logotext,
};