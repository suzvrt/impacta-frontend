import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { designSystem } from '../../styles/components';
import { formatCurrency } from '../../utils/formatters';

import { Button } from '../ui/Button';
import { projectsApi } from '../../services/api';
import { useReportPolling } from '../../hooks/useReportPolling';
import { useToastContext } from '../ui/ToastProvider';

interface ProjectReportProps {
  report: any;
  onClose: () => void;
}

export const ProjectReport: React.FC<ProjectReportProps> = ({ report, onClose }) => {
  const [pdfError, setPdfError] = useState<string | null>(null);
  const toast = useToastContext();

  // Use custom hook for intelligent polling
  const {
    status: reportGenerationStatus,
    error: pollingError,
    startReportGeneration,
    resetStatus,
  } = useReportPolling({
    projectId: report.projectId,
    onStatusChange: (status) => {
      // Clear any previous errors when status changes
      if (status.status !== 'failed') {
        setPdfError(null);
      }

      // Show toast for status changes
      if (status.status === 'generating' && status.message) {
        toast.reportGenerating(status.message);
      }
    },
    onComplete: (status) => {
      console.log('Report generation completed:', status);
      
      if (status.status === 'completed') {
        toast.reportSuccess(status.filename);
      } else if (status.status === 'failed') {
        toast.reportError(
          status.errorMessage || 'Falha na geração do relatório',
          true // isRetryable
        );
      }
    },
    onError: (error) => {
      setPdfError(error);
      toast.reportError(error, true);
    },
    adaptivePolling: true,
  });

  const handleDownloadPDF = async () => {
    try {
      setPdfError(null);

      // Check if we already have a completed report
      if (reportGenerationStatus.status === 'completed' && reportGenerationStatus.cloudinaryUrl) {
        // Download directly using new simplified endpoint
        await projectsApi.downloadReport(report.projectId);
        return;
      }

      // Start new report generation using the hook
      await startReportGeneration();

    } catch (error: any) {
      console.error('Error starting PDF generation:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Erro ao iniciar geração do PDF. Tente novamente.';
      setPdfError(errorMessage);
    }
  };

  // Download completed report using new simplified endpoint
  const downloadCompletedReport = async () => {
    try {
      await projectsApi.downloadReport(report.projectId);
      
      // Show success toast
      toast.success(
        'Download Iniciado',
        'O download do relatório foi iniciado. Verifique sua pasta de downloads.',
        4000
      );
      
    } catch (error: any) {
      console.error('Failed to download report:', error);
      const errorMessage = error.message || 'Erro ao baixar relatório. Tente novamente.';
      setPdfError(errorMessage);
      toast.error('Erro no Download', errorMessage);
    }
  };

  // Use polling error or local error
  const displayError = pdfError || pollingError;

  return createPortal(
    <div className={designSystem.modal.report.overlay} onClick={onClose}>
      <div className={designSystem.modal.report.container} onClick={(e) => e.stopPropagation()}>
        <div className={designSystem.modal.report.content}>
          {/* Modal Header */}
          <div className={designSystem.modal.report.header}>
            <div>
              <h2 className={designSystem.modal.report.title}>Relatório Executivo</h2>
              <p className={designSystem.modal.report.subtitle}>{report.projectName}</p>
            </div>
            <div className={designSystem.modal.report.actions}>
              {reportGenerationStatus.status === 'generating' && (
                <div className="flex flex-col gap-3 min-w-[280px]">
                  <div className="flex items-center gap-2 text-blue-600">
                    <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    <span className="text-sm font-medium">
                      {reportGenerationStatus.message || 'Gerando relatório...'}
                    </span>
                  </div>
                  
                  {/* Progress Bar */}
                  {typeof reportGenerationStatus.progress === 'number' && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-gray-600">
                        <span>Progresso</span>
                        <span>{reportGenerationStatus.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-500 ease-out"
                          style={{ width: `${reportGenerationStatus.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                  
                  {/* Estimated Completion */}
                  {reportGenerationStatus.estimatedCompletion && (
                    <div className="text-xs text-gray-500">
                      Previsão de conclusão: {new Date(reportGenerationStatus.estimatedCompletion).toLocaleTimeString()}
                    </div>
                  )}
                </div>
              )}

              {reportGenerationStatus.status === 'completed' && reportGenerationStatus.cloudinaryUrl && (
                <Button
                  onClick={downloadCompletedReport}
                  variant="success"
                  size="small"
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  }
                  iconPosition="left"
                >
                  Baixar Relatório
                </Button>
              )}

              {reportGenerationStatus.status === 'failed' && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-red-600">
                    {reportGenerationStatus.errorMessage || 'Falha na geração do relatório'}
                  </span>
                  <Button
                    onClick={handleDownloadPDF}
                    variant="secondary"
                    size="small"
                  >
                    Tentar Novamente
                  </Button>
                </div>
              )}

              {(reportGenerationStatus.status === 'idle' || reportGenerationStatus.status === 'not_found') && (
                <Button
                  onClick={handleDownloadPDF}
                  variant="primary"
                  size="small"
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  }
                  iconPosition="left"
                >
                  Gerar Relatório PDF
                </Button>
              )}
              <button
                onClick={onClose}
                className={designSystem.modal.report.closeButton}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Modal Content */}
          <div className={designSystem.modal.report.scrollableContent}>
            <div className="p-6">
              {/* Error Display */}
              {displayError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm font-medium text-red-800">Erro com relatório</span>
                  </div>
                  <p className="text-sm text-red-700 mt-1">{displayError}</p>
                  {reportGenerationStatus.status === 'failed' && (
                    <Button
                      onClick={() => {
                        setPdfError(null);
                        resetStatus();
                      }}
                      variant="secondary"
                      size="small"
                      className="mt-2"
                    >
                      Limpar e Tentar Novamente
                    </Button>
                  )}
                </div>
              )}

              {/* Report Preview */}
              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-navy-800 mb-2">Preview do Relatório</h3>
                  <p className="text-gray-600 mb-4">Clique em "Baixar PDF" para gerar o relatório completo em formato PDF.</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white p-3 rounded border">
                      <h4 className="font-medium text-navy-800 mb-1">Projeto</h4>
                      <p className="text-sm text-gray-600">{report.projectName}</p>
                    </div>
                    
                    <div className="bg-white p-3 rounded border">
                      <h4 className="font-medium text-navy-800 mb-1">Status</h4>
                      <p className="text-sm text-gray-600">{report.status}</p>
                    </div>
                    
                    <div className="bg-white p-3 rounded border">
                      <h4 className="font-medium text-navy-800 mb-1">Valor Solicitado</h4>
                      <p className="text-sm text-gray-600">{formatCurrency(report.totalAmountRequested)}</p>
                    </div>
                    
                    <div className="bg-white p-3 rounded border">
                      <h4 className="font-medium text-navy-800 mb-1">Beneficiários Estimados</h4>
                      <p className="text-sm text-gray-600">{report.estimatedBeneficiaries?.toLocaleString() || 'N/A'}</p>
                    </div>
                  </div>
                </div>

                {/* Report Sections Preview */}
                <div className="space-y-4">
                  <div className="border-l-4 border-navy-500 pl-4">
                    <h4 className="font-semibold text-navy-800">Resumo Executivo</h4>
                    <p className="text-sm text-gray-600 mt-1">{report.executiveSummary}</p>
                  </div>
                  
                  <div className="border-l-4 border-navy-500 pl-4">
                    <h4 className="font-semibold text-navy-800">Objetivos</h4>
                    <ul className="text-sm text-gray-600 mt-1 list-disc list-inside">
                      {report.specificObjectives?.map((objective: string, index: number) => (
                        <li key={index}>{objective}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="border-l-4 border-navy-500 pl-4">
                    <h4 className="font-semibold text-navy-800">ODS Relacionados</h4>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {report.sdgs?.map((sdg: string) => (
                        <span key={sdg} className="px-2 py-1 bg-navy-100 text-navy-800 text-xs rounded">
                          ODS {sdg}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {report.impactAnalysis && (
                    <div className="border-l-4 border-navy-500 pl-4">
                      <h4 className="font-semibold text-navy-800">Análise de IA</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Pontuação: {report.impactAnalysis.overallImpactScore}/100
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}; 