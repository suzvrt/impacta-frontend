import { PageLayout } from '../components/ui/PageLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { designSystem } from '../styles/components';
import { useLocation } from 'react-router-dom';

interface MaintenanceProps {
  message?: string;
}

export const Maintenance = ({ message }: MaintenanceProps) => {
  const location = useLocation() as { state?: { message?: string | null } };
  const displayMessage = location.state?.message ?? message;
  return (
    <PageLayout title="Manutenção em andamento" subtitle="Voltaremos em breve">
      <div className="max-w-2xl mx-auto">
        <Card>
          <div className="text-center py-6">
            <div className="text-3xl font-semibold text-navy mb-2">Em manutenção</div>
            <p className="text-gray-600 mb-6">{displayMessage || 'Estamos realizando melhorias no sistema. Tente novamente mais tarde.'}</p>
            <Button onClick={() => window.location.reload()} className={designSystem.touchOptimization.buttonTouchLarge}>
              Recarregar página
            </Button>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
};

export default Maintenance;


