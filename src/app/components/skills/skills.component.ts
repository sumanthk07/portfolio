import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  icon: string; // devicon class name
}

interface SkillCategory {
  title: string;
  emoji: string;
  gradient: string;
  glowColor: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  categories: SkillCategory[] = [
    {
      title: 'Backend & Big Data',
      emoji: '⚡',
      gradient: 'linear-gradient(135deg, #00f0ff, #0ea5e9)',
      glowColor: 'rgba(0, 240, 255, 0.3)',
      skills: [
        { name: 'Java', icon: 'devicon-java-plain colored' },
        { name: 'Spring Boot', icon: 'devicon-spring-plain colored' },
        { name: 'Apache Spark', icon: 'devicon-apachespark-original colored' },
        { name: 'Python', icon: 'devicon-python-plain colored' },
        { name: 'Kafka', icon: 'devicon-apachekafka-original' },
        { name: 'Elasticsearch', icon: 'devicon-elasticsearch-plain colored' },
        { name: 'Data Structures', icon: 'devicon-thealgorithms-plain' }
      ]
    },
    {
      title: 'Frontend & Mobile',
      emoji: '🎨',
      gradient: 'linear-gradient(135deg, #b026ff, #ec4899)',
      glowColor: 'rgba(176, 38, 255, 0.3)',
      skills: [
        { name: 'Angular', icon: 'devicon-angular-plain colored' },
        { name: 'React.js', icon: 'devicon-react-original colored' },
        { name: 'Flutter', icon: 'devicon-flutter-plain colored' }
      ]
    },
    {
      title: 'DevOps & Infra',
      emoji: '🚀',
      gradient: 'linear-gradient(135deg, #22c55e, #06b6d4)',
      glowColor: 'rgba(34, 197, 94, 0.3)',
      skills: [
        { name: 'Docker', icon: 'devicon-docker-plain colored' },
        { name: 'Kubernetes', icon: 'devicon-kubernetes-plain colored' },
        { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
        { name: 'MinIO', icon: 'devicon-minio-plain' },
        { name: 'Nginx', icon: 'devicon-nginx-original colored' },
        { name: 'Git', icon: 'devicon-git-plain colored' }
      ]
    }
  ];
}
