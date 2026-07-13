import React, { useEffect } from 'react';
import { Plus, Edit, Trash2, Loader2, AlertCircle } from 'lucide-react';
import { Modal, PageHeader } from '../common';
import { Offer, OfferInput, Partner } from '../../types';
import { cn } from '../../lib/utils';

interface OffersProps {
  offers: Offer[];
  partners: Partner[];
  onDeleteOffer: (id: string) => void;
  onSubmitOffer: (data: OfferInput, isEdit: boolean) => void;
  isOfferModalOpen: boolean;
  editingOfferId: string | null;
  onOpenOfferModal: (offerId: string | null) => void;
  onCloseOfferModal: () => void;
  onFetchOffers: () => void;
  loading?: boolean;
  error?: string | null;
}

export const OffersSection: React.FC<OffersProps> = ({
  offers,
  partners,
  onDeleteOffer,
  onSubmitOffer,
  isOfferModalOpen,
  editingOfferId,
  onOpenOfferModal,
  onCloseOfferModal,
  onFetchOffers,
  loading = false,
  error = null,
}) => {
  useEffect(() => {
    onFetchOffers();
  }, [onFetchOffers]);

  const editingOffer = offers.find((offer) => offer.id === editingOfferId) || null;

  const handleOfferSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const partner = partners.find((p) => p.id === formData.get('partnerId'));

    const offerData: OfferInput = {
      title: String(formData.get('title') || ''),
      partnerId: String(formData.get('partnerId') || ''),
      partnerName: partner?.businessName || 'Unknown',
      discountPercentage: Number(formData.get('discount')),
      category: String(formData.get('category') || ''),
      validFrom: String(formData.get('validFrom') || ''),
      validTo: String(formData.get('validTo') || ''),
      promoCode: String(formData.get('promoCode') || ''),
      premiumOnly: formData.get('premiumOnly') === 'on',
    };

    onSubmitOffer(offerData, !!editingOffer);
    onCloseOfferModal();
  };

  const openEditOffer = (offer: Offer) => {
    onOpenOfferModal(offer.id);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <PageHeader
        title="Offer Management"
        description="Create and manage promotional offers and discounts for your users."
      />

      <div className="flex justify-end">
        <button
          onClick={() => {
            onOpenOfferModal(null);
          }}
          className="flex items-center justify-center w-full sm:w-auto px-4 py-2 bg-brand-pink text-white rounded-xl hover:bg-brand-pink/90 transition-all shadow-lg shadow-brand-pink/20"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Offer
        </button>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-8 h-8 text-brand-pink animate-spin" />
        </div>
      )}

      {error && !loading && (
        <div className="flex items-center gap-3 p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {!loading && !error && (
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-bottom border-slate-200">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Offer Title
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Partner
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Discount
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Premium
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {offers.map((offer) => (
              <tr key={offer.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-slate-900">
                    {offer.title}
                  </p>
                  <p className="text-xs text-slate-400">
                    Code: {offer.promoCode}
                  </p>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {offer.partnerName}
                </td>
                <td className="px-6 py-4 text-sm font-bold text-brand-pink">
                  {offer.discountPercentage}%
                </td>
                <td className="px-6 py-4">
                  {offer.premiumOnly ? (
                    <span className="px-2 py-1 bg-amber-50 text-amber-700 text-[10px] font-bold uppercase rounded-md">
                      Premium Only
                    </span>
                  ) : (
                    <span className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold uppercase rounded-md">
                      All Users
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => openEditOffer(offer)}
                      className="p-2 text-slate-400 hover:text-brand-pink rounded-lg hover:bg-brand-pink/5"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeleteOffer(offer.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      </div>
      )}

      <Modal
        isOpen={isOfferModalOpen}
        onClose={onCloseOfferModal}
        title={editingOffer ? 'Edit Offer' : 'Create New Offer'}
      >
        <form onSubmit={handleOfferSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                Offer Title
              </label>
              <input
                name="title"
                required
                defaultValue={editingOffer?.title}
                placeholder="e.g. 20% Off on Facial Treatments"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-brand-pink/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                Partner
              </label>
              <select
                name="partnerId"
                defaultValue={editingOffer?.partnerId}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              >
                {partners.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.businessName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                Discount %
              </label>
              <input
                name="discount"
                type="number"
                required
                defaultValue={editingOffer?.discountPercentage}
                placeholder="e.g. 20"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                Category
              </label>
              <input
                name="category"
                required
                defaultValue={editingOffer?.category}
                placeholder="e.g. Skincare"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                Promo Code
              </label>
              <input
                name="promoCode"
                required
                defaultValue={editingOffer?.promoCode}
                placeholder="e.g. BEAUTY20"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                Valid From
              </label>
              <input
                name="validFrom"
                type="date"
                required
                defaultValue={editingOffer?.validFrom}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                Valid To
              </label>
              <input
                name="validTo"
                type="date"
                required
                defaultValue={editingOffer?.validTo}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              />
            </div>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              name="premiumOnly"
              id="premiumOnly"
              defaultChecked={editingOffer?.premiumOnly}
              className="w-4 h-4 text-brand-pink rounded border-slate-300"
            />
            <label htmlFor="premiumOnly" className="ml-2 text-sm text-slate-600">
              Premium Only Offer
            </label>
          </div>
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={onCloseOfferModal}
              className="flex-1 py-2 bg-slate-100 text-slate-600 font-semibold rounded-lg hover:bg-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2 bg-brand-pink text-white font-semibold rounded-lg hover:bg-brand-pink/90 transition-colors"
            >
              {editingOffer ? 'Update Offer' : 'Create Offer'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
