import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from '../components/ui/PageLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { PageLoader } from '../components/common/PageLoader';
import { Alert } from '../components/ui/Alert';
import { ProfileSettings } from '../components/profile/ProfileSettings';
import { designSystem } from '../styles/components';
import { tokenManager } from '../services/authApi';
import type { User } from '../interfaces/Auth';
import { systemSettingsApi } from '../services/api';
import {
  UserIcon,
  BellIcon,
  ShieldCheckIcon,
  LockClosedIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';

interface SettingsTab {
  id: string;
  name: string;
  icon: string;
}

const SETTINGS_TABS: SettingsTab[] = [
  { id: 'profile', name: 'Perfil', icon: 'user' },
  { id: 'notifications', name: 'Notificações', icon: 'bell' },
  { id: 'privacy', name: 'Privacidade', icon: 'shield' },
  { id: 'security', name: 'Segurança', icon: 'lock' },
  { id: 'preferences', name: 'Preferências', icon: 'cog' },
  { id: 'platform', name: 'Plataforma', icon: 'cog' },
];

export const Settings = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>('general');
  const [error] = useState<string | null>(null);
  const [maintenanceEnabled, setMaintenanceEnabled] = useState(false);
  const [maintenanceMessage, setMaintenanceMessage] = useState('');
  const [allowAdminBypass, setAllowAdminBypass] = useState(true);

  useEffect(() => {
    const userData = tokenManager.getUserData();
    if (!userData) {
      navigate('/login');
      return;
    }
    setUser(userData);
    setLoading(false);
    // Fetch platform settings if admin
    if (userData?.role === 'admin' || userData?.role === 'super_admin') {
      systemSettingsApi.get().then((settings) => {
        if (settings) {
          setMaintenanceEnabled(Boolean(settings.maintenanceEnabled));
          setMaintenanceMessage(settings.maintenanceMessage || '');
          setAllowAdminBypass(Boolean(settings.allowAdminBypass));
        }
      }).catch(() => {});
    }
  }, [navigate]);

  const handleUserUpdate = (updatedUser: User) => {
    setUser(updatedUser);
  };

  const renderTabIcon = (iconType: string) => {
    const iconClasses = "w-5 h-5";
    switch (iconType) {
      case 'user':
        return <UserIcon className={iconClasses} />;
      case 'bell':
        return <BellIcon className={iconClasses} />;
      case 'shield':
        return <ShieldCheckIcon className={iconClasses} />;
      case 'lock':
        return <LockClosedIcon className={iconClasses} />;
      case 'cog':
        return <Cog6ToothIcon className={iconClasses} />;
      default:
        return null;
    }
  };

  const renderNotificationsTab = () => (
    <div className="space-y-6">
      <Card size="lg">
        <div className="mb-6">
          <h3 className={designSystem.heading.h3}>Notificações por Email</h3>
          <p className={designSystem.heading.body}>
            Configure quais emails você deseja receber
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div>
              <h4 className="font-medium text-secondary-900">Novos Projetos</h4>
              <p className="text-sm text-secondary-600">
                Receber notificações sobre novos projetos relevantes
              </p>
            </div>
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div>
              <h4 className="font-medium text-secondary-900">Atualizações de Projetos</h4>
              <p className="text-sm text-secondary-600">
                Receber atualizações sobre projetos que você investiu
              </p>
            </div>
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div>
              <h4 className="font-medium text-secondary-900">Mensagens</h4>
              <p className="text-sm text-secondary-600">
                Receber notificações sobre novas mensagens
              </p>
            </div>
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div>
              <h4 className="font-medium text-secondary-900">Newsletter</h4>
              <p className="text-sm text-secondary-600">
                Receber newsletter semanal com resumo da plataforma
              </p>
            </div>
            <input
              type="checkbox"
              className="w-4 h-4 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
            />
          </div>
        </div>
      </Card>

      <Card size="lg">
        <div className="mb-6">
          <h3 className={designSystem.heading.h3}>Notificações Push</h3>
          <p className={designSystem.heading.body}>
            Configure notificações no navegador
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div>
              <h4 className="font-medium text-secondary-900">Notificações do Navegador</h4>
              <p className="text-sm text-secondary-600">
                Permitir notificações push no navegador
              </p>
            </div>
            <Button variant="outline" size="small">
              Ativar
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderPrivacyTab = () => (
    <div className="space-y-6">
      <Card size="lg">
        <div className="mb-6">
          <h3 className={designSystem.heading.h3}>Visibilidade do Perfil</h3>
          <p className={designSystem.heading.body}>
            Controle quem pode ver suas informações
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <input
              type="radio"
              id="public"
              name="visibility"
              defaultChecked
              className="w-4 h-4 text-primary-600 border-primary-300 focus:ring-primary-500"
            />
            <label htmlFor="public" className="flex-1">
              <div className="font-medium text-secondary-900">Público</div>
              <div className="text-sm text-secondary-600">
                Qualquer pessoa pode ver seu perfil
              </div>
            </label>
          </div>

          <div className="flex items-center gap-4">
            <input
              type="radio"
              id="private"
              name="visibility"
              className="w-4 h-4 text-primary-600 border-primary-300 focus:ring-primary-500"
            />
            <label htmlFor="private" className="flex-1">
              <div className="font-medium text-secondary-900">Privado</div>
              <div className="text-sm text-secondary-600">
                Apenas você pode ver seu perfil completo
              </div>
            </label>
          </div>

          <div className="flex items-center gap-4">
            <input
              type="radio"
              id="partners"
              name="visibility"
              className="w-4 h-4 text-primary-600 border-primary-300 focus:ring-primary-500"
            />
            <label htmlFor="partners" className="flex-1">
              <div className="font-medium text-secondary-900">Apenas Parceiros</div>
              <div className="text-sm text-secondary-600">
                Apenas empresas com quem você tem projetos podem ver seu perfil
              </div>
            </label>
          </div>
        </div>
      </Card>

      <Card size="lg">
        <div className="mb-6">
          <h3 className={designSystem.heading.h3}>Dados e Privacidade</h3>
          <p className={designSystem.heading.body}>
            Gerencie como seus dados são utilizados
          </p>
        </div>

        <div className="space-y-4">
          <Button variant="outline" className="w-full justify-start">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Baixar Meus Dados
          </Button>

          <Button variant="outline" className="w-full justify-start text-red-600 border-red-300 hover:bg-red-50">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Excluir Minha Conta
          </Button>
        </div>
      </Card>
    </div>
  );

  const renderSecurityTab = () => (
    <div className="space-y-6">
      <Card size="lg">
        <div className="mb-6">
          <h3 className={designSystem.heading.h3}>Alteração de Senha</h3>
          <p className={designSystem.heading.body}>
            Mantenha sua conta segura com uma senha forte
          </p>
        </div>

        <div className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Senha Atual
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Digite sua senha atual"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Nova Senha
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Digite sua nova senha"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Confirmar Nova Senha
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Confirme sua nova senha"
            />
          </div>

          <Button variant="primary">
            Alterar Senha
          </Button>
        </div>
      </Card>

      <Card size="lg">
        <div className="mb-6">
          <h3 className={designSystem.heading.h3}>Sessões Ativas</h3>
          <p className={designSystem.heading.body}>
            Gerencie onde você está conectado
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <div className="font-medium text-secondary-900">Windows • Chrome</div>
                <div className="text-sm text-secondary-600">São Paulo, Brasil • Atual</div>
              </div>
            </div>
            <Badge variant="success">Ativo</Badge>
          </div>

          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <div className="font-medium text-secondary-900">iPhone • Safari</div>
                <div className="text-sm text-secondary-600">São Paulo, Brasil • 2 horas atrás</div>
              </div>
            </div>
            <Button variant="outline" size="small">
              Encerrar
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderPreferencesTab = () => (
    <div className="space-y-6">
      <Card size="lg">
        <div className="mb-6">
          <h3 className={designSystem.heading.h3}>Preferências Gerais</h3>
          <p className={designSystem.heading.body}>
            Configure sua experiência na plataforma
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Idioma
            </label>
            <select className="w-full max-w-xs px-3 py-2 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option value="pt">Português (Brasil)</option>
              <option value="en">English</option>
              <option value="es">Español</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Fuso Horário
            </label>
            <select className="w-full max-w-xs px-3 py-2 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option value="America/Sao_Paulo">São Paulo (GMT-3)</option>
              <option value="America/New_York">Nova York (GMT-5)</option>
              <option value="Europe/London">Londres (GMT+0)</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div>
              <h4 className="font-medium text-secondary-900">Tema Escuro</h4>
              <p className="text-sm text-secondary-600">
                Usar tema escuro na interface
              </p>
            </div>
            <input
              type="checkbox"
              className="w-4 h-4 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div>
              <h4 className="font-medium text-secondary-900">Animações</h4>
              <p className="text-sm text-secondary-600">
                Habilitar animações na interface
              </p>
            </div>
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
            />
          </div>
        </div>
      </Card>

      {user?.role === 'company' && (
        <Card size="lg">
          <div className="mb-6">
            <h3 className={designSystem.heading.h3}>Preferências de Projeto</h3>
            <p className={designSystem.heading.body}>
              Configure como você quer ser notificado sobre oportunidades
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
              <div>
                <h4 className="font-medium text-secondary-900">Auto-aprovação de Investimentos</h4>
                <p className="text-sm text-secondary-600">
                  Aprovar automaticamente investimentos até R$ 10.000
                </p>
              </div>
              <input
                type="checkbox"
                className="w-4 h-4 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
              />
            </div>

            <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
              <div>
                <h4 className="font-medium text-secondary-900">Recomendações Inteligentes</h4>
                <p className="text-sm text-secondary-600">
                  Receber sugestões de investidores com base no perfil do projeto
                </p>
              </div>
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
              />
            </div>
          </div>
        </Card>
      )}

      {user?.role === 'investor_company' && (
        <Card size="lg">
          <div className="mb-6">
            <h3 className={designSystem.heading.h3}>Preferências de Investimento</h3>
            <p className={designSystem.heading.body}>
              Configure suas preferências para descoberta de projetos
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
              <div>
                <h4 className="font-medium text-secondary-900">Alertas de Novos Projetos</h4>
                <p className="text-sm text-secondary-600">
                  Receber alertas sobre projetos que correspondem ao seu perfil
                </p>
              </div>
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
              />
            </div>

            <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
              <div>
                <h4 className="font-medium text-secondary-900">Filtros Automáticos</h4>
                <p className="text-sm text-secondary-600">
                  Aplicar automaticamente seus filtros de preferência
                </p>
              </div>
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
              />
            </div>
          </div>
        </Card>
      )}
    </div>
  );

  const renderPlatformTab = () => (
    <div className="space-y-6">
      <Card size="lg">
        <div className="mb-6">
          <h3 className={designSystem.heading.h3}>Modo de Manutenção</h3>
          <p className={designSystem.heading.body}>
            Desative temporariamente a plataforma para usuários finais. Admins podem manter acesso se permitido.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div>
              <h4 className="font-medium text-secondary-900">Ativar manutenção</h4>
              <p className="text-sm text-secondary-600">Bloqueia acesso às rotas e API, exibindo página de manutenção</p>
            </div>
            <input
              type="checkbox"
              checked={maintenanceEnabled}
              onChange={(e) => setMaintenanceEnabled(e.target.checked)}
              className="w-5 h-5 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">Mensagem</label>
            <textarea
              value={maintenanceMessage}
              onChange={(e) => setMaintenanceMessage(e.target.value)}
              className="w-full px-3 py-2 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Ex.: Estamos atualizando nossos servidores e voltaremos em breve."
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div>
              <h4 className="font-medium text-secondary-900">Permitir acesso de administradores</h4>
              <p className="text-sm text-secondary-600">Admins podem ignorar o modo de manutenção para validações</p>
            </div>
            <input
              type="checkbox"
              checked={allowAdminBypass}
              onChange={(e) => setAllowAdminBypass(e.target.checked)}
              className="w-5 h-5 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
            />
          </div>

          <div className="flex gap-3">
            <Button
              variant="primary"
              onClick={async () => {
                await systemSettingsApi.update({
                  maintenanceEnabled,
                  maintenanceMessage: maintenanceMessage || null,
                  allowAdminBypass,
                });
              }}
            >
              Salvar
            </Button>
            <Button
              variant="outline"
              onClick={async () => {
                const settings = await systemSettingsApi.get();
                if (settings) {
                  setMaintenanceEnabled(Boolean(settings.maintenanceEnabled));
                  setMaintenanceMessage(settings.maintenanceMessage || '');
                  setAllowAdminBypass(Boolean(settings.allowAdminBypass));
                }
              }}
            >
              Recarregar
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return user ? <ProfileSettings user={user} onUserUpdate={handleUserUpdate} /> : null;
      case 'notifications':
        return renderNotificationsTab();
      case 'privacy':
        return renderPrivacyTab();
      case 'security':
        return renderSecurityTab();
      case 'preferences':
        return renderPreferencesTab();
      case 'platform':
        if (user?.role === 'admin' || user?.role === 'super_admin') {
          return renderPlatformTab();
        }
        return (
          <Alert variant="warning" title="Acesso restrito">
            Apenas administradores podem acessar esta seção.
          </Alert>
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <PageLoader
        message="Carregando configurações..."
        variant="page"
      />
    );
  }

  if (error || !user) {
    return (
      <PageLayout title="Configurações">
        <Alert variant="error" title="Erro">
          {error || 'Não foi possível carregar as configurações'}
        </Alert>
      </PageLayout>
    );
  }

  return (
    <PageLayout
      title="Configurações"
      subtitle="Gerencie suas preferências e configurações da conta"
    >
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Settings Navigation */}
        <div className="lg:w-64 flex-shrink-0">
          <Card>
            <nav className="space-y-1">
              {SETTINGS_TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`${designSystem.nav.link} ${
                    activeTab === tab.id
                      ? `${designSystem.nav.activeLink} bg-primary-50 border border-primary-200`
                      : ''
                  }`}
                >
                  {renderTabIcon(tab.icon)}
                  <span className="font-medium">{tab.name}</span>
                </button>
              ))}
            </nav>
          </Card>
        </div>

        {/* Settings Content */}
        <div className="flex-1 min-w-0">
          {renderTabContent()}
        </div>
      </div>
    </PageLayout>
  );
};