import { Modal } from './Modal.jsx'

export function ConfirmDialog({ title = 'Confirmar exclusão', message, onConfirm, onCancel }) {
  return (
    <Modal title={title} onClose={onCancel} maxWidth="max-w-sm">
      <p className="text-inkSoft">{message}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl px-4 py-3 font-medium text-inkSoft hover:bg-ink/5"
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="rounded-xl bg-coral px-5 py-3 font-medium text-white shadow-sm hover:opacity-90"
        >
          Excluir
        </button>
      </div>
    </Modal>
  )
}
