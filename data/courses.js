const path = require("path");

const allCourses = [
  {
    courseTitle: "Full Stack Web Development",
    courseDescription:
      "Learn to build modern web applications using HTML, CSS, JavaScript, React, Node.js, and MongoDB from scratch.",
    image: path.join(__dirname, "../public/images/image1.jpg"),
  },
  {
    courseTitle: "Python for Data Science",
    courseDescription:
      "Master Python programming for data analysis, visualization, and machine learning using Pandas, NumPy, and Scikit-learn.",
    image: path.join(__dirname, "../public/images/image2.jpg"),
  },
  {
    courseTitle: "UI/UX Design Essentials",
    courseDescription:
      "Learn the principles of user-centered design and create beautiful, intuitive interfaces using Figma and Adobe XD.",
    image: path.join(__dirname, "../public/images/image3.jpg"),
  },
  {
    courseTitle: "React.js Complete Guide",
    courseDescription:
      "Dive deep into React.js and learn hooks, context API, state management, and building scalable front-end applications.",
    image: path.join(__dirname, "../public/images/image4.jpg"),
  },

  {
    courseTitle: "Machine Learning Fundamentals",
    courseDescription:
      "Understand core ML algorithms, supervised and unsupervised learning, and implement models in Python using Scikit-learn.",
    image: path.join(__dirname, "../public/images/image5.jpg"),
  },
];

module.exports = allCourses;
