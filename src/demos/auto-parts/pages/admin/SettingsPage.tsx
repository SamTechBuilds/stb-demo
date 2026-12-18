import { useState } from 'react';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { Button } from '@/shared/ui';
import { useToast } from '@/shared/hooks/useToast';

export function SettingsPage() {
  const { resetDemo, products, orders, customers } = useStore();
  const { toast } = useToast();
  const [confirmReset, setConfirmReset] = useState(false);

  const handleReset = () => {
    resetDemo();
    toast('Demo data has been reset to defaults', 'success');
    setConfirmReset(false);
  };

  return (
    <div className="max-w-2xl">
      <h2 className="text-lg font-bold text-navy-900 mb-6">Settings</h2>

      {/* Demo stats */}
      <div className="bg-white rounded-xl border border-navy-200 p-5 mb-6">
        <h3 className="font-semibold text-navy-900 mb-3">Demo Data Summary</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-navy-900">{products.length}</p>
            <p className="text-xs text-navy-400">Products</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-navy-900">{orders.length}</p>
            <p className="text-xs text-navy-400">Orders</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-navy-900">{customers.length}</p>
            <p className="text-xs text-navy-400">Customers</p>
          </div>
        </div>
        <p className="text-xs text-navy-400 mt-3">All data is stored locally in your browser using LocalStorage.</p>
      </div>

      {/* Store info */}
      <div className="bg-white rounded-xl border border-navy-200 p-5 mb-6">
        <h3 className="font-semibold text-navy-900 mb-3">Store Configuration</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-navy-500">Store Name</span>
            <span className="font-medium text-navy-900">AutoParts Pro</span>
          </div>
          <div className="flex justify-between">
            <span className="text-navy-500">Currency</span>
            <span className="font-medium text-navy-900">INR (₹)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-navy-500">Tax Rate</span>
            <span className="font-medium text-navy-900">18% GST (simulated)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-navy-500">Free Delivery Above</span>
            <span className="font-medium text-navy-900">₹2,000</span>
          </div>
          <div className="flex justify-between">
            <span className="text-navy-500">Payment Gateway</span>
            <span className="font-medium text-navy-900">DemoPay (simulated)</span>
          </div>
        </div>
        <p className="text-xs text-accent-600 mt-3 font-medium">
          These values are for demonstration only. In a production build, all settings would be configurable from this panel.
        </p>
      </div>

      {/* Reset demo */}
      <div className="bg-white rounded-xl border border-red-200 p-5">
        <h3 className="font-semibold text-red-700 mb-2">Reset Demo Data</h3>
        <p className="text-sm text-navy-500 mb-4">
          This will clear all changes you have made and restore the original sample products, orders and customers.
          This action cannot be undone.
        </p>
        {!confirmReset ? (
          <Button variant="danger" onClick={() => setConfirmReset(true)}>
            Reset All Demo Data
          </Button>
        ) : (
          <div className="flex items-center gap-3">
            <Button variant="danger" onClick={handleReset}>Yes, Reset Everything</Button>
            <Button variant="outline" onClick={() => setConfirmReset(false)}>Cancel</Button>
          </div>
        )}
      </div>

      {/* Footer note */}
      <p className="mt-6 text-xs text-navy-400 text-center">
        AutoParts Pro is a demo application built by Sam Tech Builds.
        No real transactions are processed. All data is fictional.
      </p>
    </div>
  );
}
