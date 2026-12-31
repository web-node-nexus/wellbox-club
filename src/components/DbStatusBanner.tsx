import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { AlertTriangle, ExternalLink, X } from 'lucide-react';

const SQL_EDITOR =
  'https://supabase.com/dashboard/project/ijvjfrffozcyudxdagji/sql/new';

export default function DbStatusBanner() {
  const { dbError, authReady } = useAuth();
  const [dismissed, setDismissed] = useState(() => sessionStorage.getItem('jb-db-banner') === '1');
  if (!authReady || !dbError || dismissed) return null;

  const missingTable =
    dbError.includes('Could not find the table') ||
    dbError.includes('schema cache') ||
    dbError.includes('PGRST205') ||
    dbError.includes('members');

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-2xl rounded-sm border border-[#E8D5A3] bg-[#FFFFFF] p-4 shadow-lg">
      <div className="flex gap-3">
        <AlertTriangle className="h-5 w-5 shrink-0 text-[#C9A227]" />
        <div className="space-y-2 text-sm text-[#1C1917] flex-1">
          <p className="font-semibold">
            {missingTable
              ? 'Supabase tables are not set up yet'
              : 'Supabase connection issue'}
          </p>
          <p className="text-[#6B645C]">
            {missingTable
              ? 'Run supabase/schema.sql once in the SQL Editor — then members can login from any browser.'
              : dbError}
          </p>
          <a
            href={SQL_EDITOR}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#1C1917] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#C9A227]"
          >
            Open Supabase SQL Editor
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
        <button
          type="button"
          onClick={() => {
            sessionStorage.setItem('jb-db-banner', '1');
            setDismissed(true);
          }}
          className="h-8 w-8 shrink-0 flex items-center justify-center text-[#6B645C] hover:text-[#1C1917]"
          aria-label="Dismiss"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
