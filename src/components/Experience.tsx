import { Card } from "./ui/card";
import { Briefcase, GraduationCap } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      title: "Senior Data Analyst",
      company: "Tech Innovations Inc.",
      period: "2022 - Present",
      description: "Lead analytics initiatives for product optimization and customer insights. Manage a team of 3 junior analysts and drive data strategy across departments.",
      achievements: [
        "Implemented automated reporting system saving 20 hours/week",
        "Led migration to cloud-based data warehouse",
        "Increased dashboard adoption by 150%"
      ]
    },
    {
      title: "Data Analyst",
      company: "Growth Marketing Co.",
      period: "2020 - 2022",
      description: "Analyzed marketing campaign performance and customer behavior patterns to drive growth initiatives.",
      achievements: [
        "Built predictive models improving campaign ROI by 35%",
        "Developed customer segmentation framework",
        "Created executive dashboards for C-suite"
      ]
    },
    {
      title: "Junior Data Analyst",
      company: "Retail Analytics Solutions",
      period: "2018 - 2020",
      description: "Supported data collection, cleaning, and analysis for retail clients.",
      achievements: [
        "Processed and analyzed 10M+ transaction records",
        "Created 50+ custom reports and visualizations",
        "Improved data quality processes"
      ]
    }
  ];

  const education = [
    {
      degree: "Master of Science in Data Science",
      school: "University of Technology",
      period: "2016 - 2018",
      details: "Focus on Machine Learning and Statistical Analysis"
    },
    {
      degree: "Bachelor of Science in Statistics",
      school: "State University",
      period: "2012 - 2016",
      details: "Minor in Computer Science"
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center mb-12 text-gray-900">Experience & Education</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Work Experience */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Briefcase className="w-6 h-6 text-blue-600" />
              <h3 className="text-gray-900">Work Experience</h3>
            </div>
            
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <Card key={index} className="p-6">
                  <h4 className="text-gray-900 mb-1">{exp.title}</h4>
                  <div className="text-blue-600 mb-1">{exp.company}</div>
                  <div className="text-sm text-gray-500 mb-3">{exp.period}</div>
                  <p className="text-gray-600 mb-3">{exp.description}</p>
                  <ul className="space-y-1">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Education */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="w-6 h-6 text-blue-600" />
              <h3 className="text-gray-900">Education</h3>
            </div>
            
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="p-6">
                  <h4 className="text-gray-900 mb-1">{edu.degree}</h4>
                  <div className="text-blue-600 mb-1">{edu.school}</div>
                  <div className="text-sm text-gray-500 mb-2">{edu.period}</div>
                  <p className="text-sm text-gray-600">{edu.details}</p>
                </Card>
              ))}
              
              {/* Certifications */}
              <Card className="p-6 bg-blue-50 border-blue-200">
                <h4 className="text-gray-900 mb-3">Certifications</h4>
                <ul className="space-y-2">
                  <li className="text-sm text-gray-700">• Google Professional Data Analyst</li>
                  <li className="text-sm text-gray-700">• AWS Certified Data Analytics</li>
                  <li className="text-sm text-gray-700">• Tableau Desktop Specialist</li>
                  <li className="text-sm text-gray-700">• Microsoft Power BI Certification</li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
