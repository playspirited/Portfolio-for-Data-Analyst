import { Card } from "./ui/card";
import { TrendingUp, Database, PieChart, Target } from "lucide-react";

export function About() {
  const stats = [
    { number: "5+", label: "Years Experience" },
    { number: "100+", label: "Projects Completed" },
    { number: "50+", label: "Happy Clients" },
    { number: "15+", label: "Awards Won" },
  ];

  const services = [
    {
      icon: TrendingUp,
      title: "Predictive Analytics",
      description: "Building models to forecast trends and business outcomes with high accuracy."
    },
    {
      icon: Database,
      title: "Data Management",
      description: "Designing and maintaining efficient data pipelines and warehouses."
    },
    {
      icon: PieChart,
      title: "Data Visualization",
      description: "Creating compelling dashboards and reports that tell meaningful stories."
    },
    {
      icon: Target,
      title: "Business Intelligence",
      description: "Transforming complex data into actionable insights for strategic decisions."
    }
  ];

  return (
    <section id="about" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl mb-2 text-gray-900">{stat.number}</div>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* About Content */}
        <div className="max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl mb-6 text-gray-900 text-center">About Me</h2>
          <p className="text-lg text-gray-600 text-center mb-6">
            I'm a passionate data analyst with over 5 years of experience turning complex datasets 
            into clear, actionable insights. My expertise spans statistical analysis, machine learning, 
            and data visualization.
          </p>
          <p className="text-lg text-gray-600 text-center">
            I specialize in helping businesses make data-driven decisions that drive growth and 
            efficiency. From predictive modeling to interactive dashboards, I bring technical 
            expertise and strategic thinking to every project.
          </p>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-3xl mb-12 text-gray-900 text-center">What I Do</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow">
                  <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-gray-900" />
                  </div>
                  <h4 className="mb-3 text-gray-900">{service.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
