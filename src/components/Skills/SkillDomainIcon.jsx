import { BrainCircuit, Code, Database, Layers, Server, Wrench } from 'lucide-react';

/** Static icon switcher for skill domains (avoids dynamic component lookup during render). */
export function SkillDomainIcon({ domainId, className = 'h-4 w-4' }) {
  switch (domainId) {
    case 'all':
      return <Layers className={className} aria-hidden="true" />;
    case 'backend':
      return <Server className={className} aria-hidden="true" />;
    case 'ai-ml':
      return <BrainCircuit className={className} aria-hidden="true" />;
    case 'databases-data':
      return <Database className={className} aria-hidden="true" />;
    case 'tools-platforms':
      return <Wrench className={className} aria-hidden="true" />;
    case 'programming':
    default:
      return <Code className={className} aria-hidden="true" />;
  }
}
