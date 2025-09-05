import { projects } from '@/lib/resume-data';
import { EditProjectForm } from './edit-project-form';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function AdminContentPage() {
  return (
    <div>
      <p className="text-muted-foreground mb-6">
        Edit the content of your resume. Changes will be reflected on the main site after saving.
      </p>
      
      <h2 className="text-2xl font-bold text-accent mb-4">Projects</h2>
      <Accordion type="single" collapsible className="w-full">
        {projects.map(project => (
          <AccordionItem value={project.id} key={project.id}>
            <AccordionTrigger className="text-lg hover:no-underline">{project.name}</AccordionTrigger>
            <AccordionContent>
              <EditProjectForm project={project} />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
