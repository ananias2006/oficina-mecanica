import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  BookingValidationResult,
  buildBookingMessage,
  buildWhatsAppUrl,
  validateBookingForm,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';

interface ScheduleModalProps {
  isOpen: boolean;
  initialService: string;
  onClose: () => void;
}

export function ScheduleModal({
  isOpen,
  initialService,
  onClose,
}: ScheduleModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [serviceTitle, setServiceTitle] = useState(
    initialService || SITE_CONFIG.services[0].title
  );
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<BookingValidationResult['errors']>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setServiceTitle(initialService || SITE_CONFIG.services[0].title);
      setErrors({});
      setReadyUrl(null);
    }
  }, [isOpen, initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBookingForm({
      customerName,
      vehicleModel,
      serviceTitle,
      notes,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      setReadyUrl(null);
      return;
    }

    setErrors({});
    const message = buildBookingMessage({
      customerName,
      vehicleModel,
      serviceTitle,
      notes,
    });
    const url = buildWhatsAppUrl(message);
    setReadyUrl(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010614]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="schedule-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="modal-garimpo relative w-full max-w-lg rounded-2xl p-6 sm:p-8 text-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela de agendamento"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-lg border border-blue-400/30 flex items-center justify-center text-slate-300 hover:text-white hover:border-sky-400 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <h2
          id="schedule-modal-title"
          className="pr-12 font-display italic font-extrabold uppercase text-2xl sm:text-3xl tracking-tight text-metallic"
        >
          AGENDAR ATENDIMENTO
        </h2>
        <p className="mt-1.5 text-sm text-slate-300">
          Preencha os dados do seu veículo para gerar sua mensagem direta para o nosso
          WhatsApp <span className="tabular-nums text-sky-300">{SITE_CONFIG.contact.phoneDisplay}</span>.
        </p>

        {readyUrl ? (
          <div className="mt-6 rounded-xl border border-sky-400/40 bg-[#051845]/90 p-5 space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-white">Solicitação pronta para envio</h3>
                <p className="mt-1 text-sm text-slate-300">
                  Clique no botão abaixo para abrir o WhatsApp com os dados preenchidos de{' '}
                  <strong className="text-white">{customerName}</strong> ({vehicleModel}).
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={readyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-garimpo-glow flex-1 inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full text-sm font-medium text-white"
              >
                <WhatsAppIcon className="w-4 h-4 text-sky-200" />
                <span>Abrir WhatsApp Agora</span>
              </a>
              <button
                type="button"
                onClick={() => setReadyUrl(null)}
                className="px-4 py-3 rounded-full border border-blue-400/30 text-sm text-slate-200 hover:text-white hover:border-sky-400 transition-colors cursor-pointer"
              >
                Editar Dados
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="booking-name" className="block text-xs font-medium text-slate-200 mb-1.5">
                Seu Nome *
              </label>
              <input
                id="booking-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ex.: Carlos Eduardo"
                className="w-full rounded-xl bg-[#020B23]/80 border border-blue-400/30 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400"
              />
              {errors.customerName && (
                <p className="mt-1 text-xs text-red-400">{errors.customerName}</p>
              )}
            </div>

            <div>
              <label htmlFor="booking-vehicle" className="block text-xs font-medium text-slate-200 mb-1.5">
                Veículo (Modelo / Ano) *
              </label>
              <input
                id="booking-vehicle"
                type="text"
                value={vehicleModel}
                onChange={(e) => setVehicleModel(e.target.value)}
                placeholder="Ex.: Onix 1.0 2021"
                className="w-full rounded-xl bg-[#020B23]/80 border border-blue-400/30 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400"
              />
              {errors.vehicleModel && (
                <p className="mt-1 text-xs text-red-400">{errors.vehicleModel}</p>
              )}
            </div>

            <div>
              <label htmlFor="booking-service" className="block text-xs font-medium text-slate-200 mb-1.5">
                Serviço Desejado *
              </label>
              <select
                id="booking-service"
                value={serviceTitle}
                onChange={(e) => setServiceTitle(e.target.value)}
                className="w-full rounded-xl bg-[#020B23]/90 border border-blue-400/30 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
              >
                {SITE_CONFIG.services.map((srv) => (
                  <option key={srv.id} value={srv.title}>
                    {srv.title}
                  </option>
                ))}
              </select>
              {errors.serviceTitle && (
                <p className="mt-1 text-xs text-red-400">{errors.serviceTitle}</p>
              )}
            </div>

            <div>
              <label htmlFor="booking-notes" className="block text-xs font-medium text-slate-200 mb-1.5">
                Observações (opcional)
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Descreva sintomas, revisão desejada ou melhor horário..."
                className="w-full rounded-xl bg-[#020B23]/80 border border-blue-400/30 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400 resize-none"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full border border-blue-400/30 text-sm text-slate-200 hover:text-white hover:border-sky-400 transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn-garimpo-glow inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full text-sm font-medium text-white cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4 text-sky-200" />
                <span>Enviar pelo WhatsApp</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
