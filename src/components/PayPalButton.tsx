import React, { useEffect, useRef } from "react";

interface PayPalButtonProps {
  amount: string;
  planName: string;
  onSuccess: () => void;
  onError: (error: any) => void;
}

declare global {
  interface Window {
    paypal: any;
  }
}

export default function PayPalButton({ amount, planName, onSuccess, onError }: PayPalButtonProps) {
  const paypalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isMounted = true;
    let timeoutId: number;

    const renderButtons = () => {
      if (!isMounted) return;

      // Note: If components=hosted-buttons is used, window.paypal.Buttons might not exist
      if (window.paypal && (window.paypal.Buttons || window.paypal.HostedButtons) && paypalRef.current) {
        const container = paypalRef.current;
        container.innerHTML = "";

        if (window.paypal.Buttons) {
          window.paypal.Buttons({
            createOrder: (data: any, actions: any) => {
              return actions.order.create({
                purchase_units: [
                  {
                    amount: {
                      currency_code: "USD",
                      value: parseFloat(amount).toFixed(2),
                    },
                  },
                ],
              });
            },
            onApprove: async (data: any, actions: any) => {
              try {
                await actions.order.capture();
                if (isMounted) onSuccess();
              } catch (err) {
                console.error("Capture Error:", err);
                if (isMounted) onError(err);
              }
            },
            onError: (err: any) => {
              console.error("PayPal Error:", err);
              if (isMounted) onError(err);
            },
            style: {
              layout: 'vertical',
              color:  'blue',
              shape:  'rect',
              label:  'pay',
            }
          }).render(container).catch((err: any) => {
            if (isMounted) console.error("PayPal Render Error:", err);
          });
        } else {
          // If only HostedButtons are available, we notify the user
          container.innerHTML = `
            <div class="p-4 bg-white/5 border border-dashed border-white/10 rounded-xl text-xs text-white/40">
              PayPal SDK loaded in "Hosted Buttons" mode (Restricted).<br/>
              Standard dynamic checkout is disabled for this Client ID.
            </div>
          `;
        }
      } else if (!window.paypal) {
        timeoutId = window.setTimeout(renderButtons, 500);
      }
    };

    renderButtons();

    return () => {
      isMounted = false;
      if (timeoutId) clearTimeout(timeoutId);
      if (paypalRef.current) {
        paypalRef.current.innerHTML = "";
      }
    };
  }, [amount, planName, onSuccess, onError]);

  return (
    <div className="flex flex-col gap-6">
      <div ref={paypalRef} className="w-full min-h-[100px]" />
      
      <div className="pt-4 border-t border-white/5 text-center">
        <p className="text-[10px] text-white/40 mb-3 px-4">
          Auth Failed (403)? This Client ID is restricted. Use a REST API Client ID for real payments.
        </p>
        <button 
          onClick={onSuccess}
          className="text-xs font-bold text-brand-primary/60 hover:text-brand-primary hover:underline transition-all"
        >
          [ Simulate Successful Payment for Demo ]
        </button>
      </div>
    </div>
  );
}
