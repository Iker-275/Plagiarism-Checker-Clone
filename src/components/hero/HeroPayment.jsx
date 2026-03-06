
import React from "react"
import { CheckCircle2, UploadCloud, ArrowRight, Shield, CreditCard, Lock } from 'lucide-react';


function PaymentOption(props) {
    return (
        <div className="bg-white dark:bg-slate-700/80 rounded-lg p-2 shadow-sm border border-slate-200 dark:border-slate-600 hover:shadow-md hover:scale-105 transition-all duration-200" title={props.title}>
            <img alt={props.title} className="h-6 w-auto object-contain" src={props.src} />
        </div>
    )
}
function PaymentButton(props) {
    return (
        <button className="w-full py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-violet-500/30 hover:shadow-xl hover:shadow-violet-500/40 transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2">
            <CreditCard size={20} />
            {props.title}
        </button>
    )
}

function PricingButton(props) {
    return (
        <button
        onClick={props.onClick}
                      key={props.key}
                      className={`relative py-2 rounded-lg font-semibold text-xs transition-all ${props.active
                          ? 'bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-md shadow-violet-500/30'
                          : 'bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-violet-500/20'
                        }`}
                    >
                      {props.amount}
                      {props.discount && (
                        <span className="absolute -top-1.5 -right-1.5 bg-green-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-md">
                          -{props.discount}%
                        </span>
                      )}
                    </button>
    )
}


export { PaymentOption, PaymentButton,PricingButton }