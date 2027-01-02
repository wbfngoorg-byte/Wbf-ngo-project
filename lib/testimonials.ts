export type CommunityTestimonial = {
  id: string;
  name: string;
  rating: number;
  paragraphs: string[];
  excerpt?: boolean;
};

export const googleReviewsUrl = "https://www.google.com/search?q=well+beign+foundation#lrd=0x390ce389c7823a07:0xb6d8f2d8670dcaee,1,,,,";

// Transcribed from the review screenshots supplied by the foundation.
// Ratings follow the review's rating row, not decorative stars in its text.
// Duplicate screenshots are merged; hidden continuations and dates are not inferred.
export const communityTestimonials: CommunityTestimonial[] = [
  {
    id: "sumayya-khan", name: "Sumayya Khan", rating: 5,
    paragraphs: [
      "It was a pleasure collaborating with the Well Being Foundation. Our first interaction itself was a wonderful experience.",
      "A special thanks to Farha Ma'am for being so kind, humble, supportive, and encouraging throughout. Her leadership and positive approach made the collaboration even more meaningful.",
      "I was truly impressed by the organization's excellent planning, management, and way of working. The Well Being Foundation is doing remarkable work at the grassroots level, creating a real and lasting impact in communities.",
      "Looking forward to many more opportunities to collaborate and contribute together. Wishing the entire team continued success in their inspiring journey!",
    ],
  },
  {
    id: "ilma-fatima", name: "Ilma Fatima", rating: 5,
    paragraphs: ["Well Being Foundation is doing meaningful work for the community and supporting people in need. Their dedication and compassion towards social welfare are truly appreciable. It is inspiring to see an organization working with such sincerity and commitment. Wishing the entire team continued success in their efforts."],
  },
  {
    id: "mohammad-saad", name: "Mohammad Saad", rating: 4, excerpt: true,
    paragraphs: ["I am truly impressed by the work of the Well Being Foundation. Their commitment to helping people and creating a positive change in society is remarkable."],
  },
  {
    id: "mohd-rayyan", name: "Mohd Rayyan", rating: 5, excerpt: true,
    paragraphs: ["It was a pleasure collaborating with the Well Being Foundation. Our first interaction itself was a wonderful experience."],
  },
  {
    id: "ayub-khan", name: "Ayub Khan", rating: 5,
    paragraphs: ["The Well Being Foundation is doing valuable work for the community. I appreciate the efforts of the team and their commitment towards creating a positive impact. Wishing the entire team continued success in their future initiatives."],
  },
  {
    id: "ayeshaa", name: "Ayeshaa", rating: 3,
    paragraphs: ["The work being done by the Foundation is genuinely encouraging. It is wonderful to see people coming together with the aim of helping others and contributing to society. Wishing the organisation continued growth and success."],
  },
  {
    id: "yoora", name: "Yoora", rating: 5, excerpt: true,
    paragraphs: ["I wish there would have been a possibility to rate Well Being Foundation more than five stars. This foundation provided me with some memorable experience. Since the very beginning, it was evident that the organization has a clear mission…"],
  },
  {
    id: "ashhar-ali", name: "ASHHAR ALI", rating: 5,
    paragraphs: ["Such a meaningful initiative for society. The efforts put into supporting people and creating awareness are truly appreciable. It is always encouraging to see organisations working for the betterment of the community."],
  },
  {
    id: "iqra", name: "Iqra", rating: 5, excerpt: true,
    paragraphs: ["This NGO is doing truly meaningful work for the community. The team is hardworking, kind, and genuinely dedicated to helping people in need. Their efforts in education, women empowerment, entrepreneurship, healthcare, and social welfare are…"],
  },
  {
    id: "harshvardhan-malik", name: "Harshvardhan Malik", rating: 5,
    paragraphs: ["Had a great experience with this NGO. The team is dedicated, supportive, and genuinely committed to creating a positive impact through education, women empowerment, and community welfare initiatives. Truly inspiring work that is making a real difference in society."],
  },
  {
    id: "gaurav-jamnal", name: "Gaurav Jamnal", rating: 5,
    paragraphs: ["Well Being Foundation is doing great work for society. The organization helps people through social activities, support programs, and awareness campaigns. The team members are cooperative, kind, and dedicated to making a positive impact on the community. It is a good platform for learning, helping others, and gaining experience."],
  },
  {
    id: "jai-ram-yadav", name: "JAI RAM YADAV", rating: 5,
    paragraphs: ["The efforts of Well Being Foundation in promoting education, awareness, and empowerment are commendable. Their work reflects a strong commitment to social responsibility and community development. Wishing them continued success in their mission."],
  },
  {
    id: "swaleha-saifi", name: "Swaleha Saifi", rating: 5,
    paragraphs: ["Really appreciate the work being done by this organisation. Their initiatives for community welfare and social development are commendable. Keep up the great work"],
  },
  {
    id: "mohd-anas", name: "MOHD ANAS", rating: 5,
    paragraphs: ["The volunteers at Well Being Foundation are passionate and hardworking. They create a positive environment and ensure that every activity benefits the community. Keep up the great work!"],
  },
  {
    id: "hemanshu-yadav", name: "Hemanshu Yadav", rating: 5,
    paragraphs: ["I had a wonderful experience volunteering with Well Being Foundation. The team is professional, supportive, and genuinely committed to creating positive change in society."],
  },
  {
    id: "tariq-abdullah", name: "Tariq Abdullah", rating: 5,
    paragraphs: ["This NGO is working for the betterment of society for over 10 years since I know. Great job!"],
  },
  {
    id: "jyotirmaya-sharma", name: "Jyotirmaya Sharma", rating: 5,
    paragraphs: ["The foundation's efforts towards helping children and empowering women deserve appreciation. Their programs are well-organized and reach the people who need support the most."],
  },
  {
    id: "vidisha-rana", name: "Vidisha Rana", rating: 5,
    paragraphs: ["Had a great experience visiting the stalls by Well Being Foundation. The products were meaningful, well-made, and supported a powerful social cause. The team was warm and explained their work with genuine passion. Truly inspiring initiative that creates real impact."],
  },
  {
    id: "ayan-xo", name: "Ayan. xo", rating: 5,
    paragraphs: ["a wonderful NGO doing meaningful work. Great experience and very supportive staff. Keep up the excellent work"],
  },
  {
    id: "faizan-chaudhry", name: "Faizan Chaudhry", rating: 5,
    paragraphs: ["An excellent NGO that focuses on sustainable development and social welfare. Their volunteers and staff are passionate about making a positive impact."],
  },
  {
    id: "prince-kudiya", name: "Prince Kudiya", rating: 5,
    paragraphs: ["Well Being Foundation is doing outstanding work in the fields of education, health awareness, and skill development. It is encouraging to see such genuine efforts for social change."],
  },
  {
    id: "tanmay-oraon", name: "Tanmay Oraon", rating: 5,
    paragraphs: ["A highly trustworthy NGO working for meaningful social causes. Their initiatives in education and community development are making a real difference in people's lives."],
  },
  {
    id: "unaiza-hussain", name: "Unaiza Hussain", rating: 5,
    paragraphs: ["the NGO is doing a fabulous work with dedicated volunteers and such attentive staff. true meaningful work"],
  },
  {
    id: "daksh-gupta", name: "Daksh Gupta", rating: 5,
    paragraphs: ["Very good motive of the foundation and i think everyone should contribute at least some in any way to this foundation they are helping students with need as well as women empowerment."],
  },
  {
    id: "abhinav-kumar-rai", name: "ABHINAV KUMAR RAI", rating: 5,
    paragraphs: ["An inspiring NGO doing remarkable work for the community with dedicated volunteers, genuine compassion, transparent efforts, and a lasting positive impact."],
  },
  {
    id: "amit-pal", name: "Amit pal", rating: 4, excerpt: true,
    paragraphs: ["This place is very safe and comfortable for women and children. The staff is extremely polite, caring, and supportive. The facilities are clean and well-maintained, which is especially important for kids. The overall environment feels…"],
  },
  {
    id: "ankit-kumar", name: "Ankit Kumar", rating: 5,
    paragraphs: ["I appreciate the foundation's commitment to community service. Their initiatives are well-planned and create lasting benefits for the beneficiaries."],
  },
  {
    id: "lavanya-mehdiratta", name: "Lavanya Mehdiratta", rating: 5,
    paragraphs: ["Really inspiring NGO with a dedicated team. Got to learn a lot and see real impact on the ground. Great experience and meaningful work. Would definitely recommend supporting them."],
  },
  {
    id: "muskan-saifi", name: "Muskan Saifi", rating: 5,
    paragraphs: ["Great work by the Well Being Foundation. Their efforts towards helping people are truly appreciated"],
  },
  {
    id: "iqra-choudhary", name: "Iqra Choudhary", rating: 5,
    paragraphs: ["Well Being Foundation is doing excellent work for the community. Their programs are thoughtful, impactful, and focused on improving people’s lives. Truly commendable!"],
  },
  {
    id: "ayesha-khan", name: "Ayesha Khan", rating: 5,
    paragraphs: ["Really impressed by the dedication and efforts of the team. Wishing them continued success."],
  },
  {
    id: "sahar-h", name: "Sahar H", rating: 5,
    paragraphs: ["A meaningful organization that truly gives back to the community. Their work creates positive change, brings people together, and supports a stronger, more caring future."],
  },
  {
    id: "mohd-asim", name: "mohd asim", rating: 5,
    paragraphs: ["The team seems very committed to their mission. Appreciate the work they are doing."],
  },
  {
    id: "kritika-singh", name: "Kritika Singh Student Exchange Officer, IPGA-SF", rating: 5,
    paragraphs: ["Had an amazing experience with wellbeing foundation… An incredibly professional and passionate organization that creates meaningful impact through collaboration, learning, and community driven initiatives."],
  },
  {
    id: "sania-shah", name: "Sania Shah", rating: 5,
    paragraphs: ["Well being foundation are doing great work for the community. The staff here is very supportive,cooperative and understanding .The initiate of this foundation is only on health and education."],
  },
  {
    id: "muhammad-humaid", name: "Muhammad Humaid", rating: 4,
    paragraphs: ["Wonderful organisation with a great team. Truly enriching experience."],
  },
  {
    id: "ella-aziz", name: "Ella Aziz", rating: 5,
    paragraphs: ["The products made by the women entrepreneurs are truly amazing, especially the tote bags, jewelry, and paper-mâché items. The quality, creativity, and craftsmanship are outstanding. Great work by Well Being Foundation NGO in empowering women and supporting their entrepreneurial journey. Wishing them continued success and growth!"],
  },
  {
    id: "md-bilal", name: "Md Bilal", rating: 5,
    paragraphs: ["Great experience! Very supportive team and meaningful work."],
  },
  {
    id: "mohd-ahtesham", name: "MOHD AHTESHAM", rating: 5, excerpt: true,
    paragraphs: [
      "May god keep you all blessed for your great service to people.",
      "Doing amazing work for poor kid, help to the Needy People and child education.…",
    ],
  },
];
