import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { designSystem } from '../../styles/components';
import { formatCurrency } from '../../utils/formatters';

import { Button } from '../ui/Button';
import { projectApi } from '../../services/projectApi';

interface ProjectReportProps {
  report: any;
  onClose: () => void;
}

export const ProjectReport: React.FC<ProjectReportProps> = ({ report, onClose }) => {
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const handleDownloadPDF = async () => {
    try {
      setPdfLoading(true);
      setPdfError(null);
      
      await projectApi.downloadReportPdf(report.projectId);
      
    } catch (error: any) {
      console.error('Error downloading PDF:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Erro ao baixar o PDF. Tente novamente.';
      setPdfError(errorMessage);
    } finally {
      setPdfLoading(false);
    }
  };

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
              <Button
                onClick={handleDownloadPDF}
                variant="primary"
                size="small"
                loading={pdfLoading}
                icon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                }
                iconPosition="left"
              >
                {pdfLoading ? 'Gerando PDF...' : 'Baixar PDF'}
              </Button>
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
              {pdfError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm font-medium text-red-800">Erro ao baixar PDF</span>
                  </div>
                  <p className="text-sm text-red-700 mt-1">{pdfError}</p>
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