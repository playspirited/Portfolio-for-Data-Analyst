import { Badge } from "./ui/badge";
import { Card } from "./ui/card";

export function Skills() {
  const skillCategories = [
    {
      category: "Programming Languages",
      skills: ["Python", "R", "SQL", "JavaScript", "SAS"]
    },
    {
      category: "Data Analysis Tools",
      skills: ["Pandas", "NumPy", "Scikit-learn", "TensorFlow", "PyTorch"]
    },
    {
      category: "Visualization",
      skills: ["Tableau", "Power BI", "Matplotlib", "Seaborn", "D3.js", "Plotly"]
    },
    {
      category: "Databases",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "BigQuery", "Snowflake"]
    },
    {
      category: "Statistical Methods",
      skills: ["Regression Analysis", "Hypothesis Testing", "A/B Testing", "Time Series", "Clustering"]
    },
    {
      category: "Tools & Platforms",
      skills: ["Jupyter", "Git", "Docker", "AWS", "Azure", "Google Cloud"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center mb-4 text-gray-900">Technical Skills</h2>
        
        <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-12">
          A comprehensive toolkit for tackling any data challenge
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card key={index} className="p-6">
              <h3 className="mb-4 text-gray-900">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge key={skillIndex} variant="secondary" className="px-3 py-1">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
