import React from 'react';
import { BookOpen, Download, Settings, Search } from 'lucide-react';
import { useBibliography } from '../../hooks/useBibliography';
import { CITATION_STYLES } from '../../utils/constants';
import Button from '../UI/Button';
import Select from '../UI/Select';

const Header = ({ onExportClick, onSettingsClick }) => {
  const { currentStyle, setStyle, references, searchTerm, setSearchTerm } = useBibliography();
  const styleOptions = [
    { value: CITATION_STYLES.APA, label: 'APA Style' },
    { value: CITATION_STYLES.MLA, label: 'MLA Style' },
    { value: CITATION_STYLES.CHICAGO, label: 'Chicago Style' },
    { value: CITATION_STYLES.IEEE, label: 'IEEE Style' }
  ];

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg">
            <BookOpen className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Bibliography Manager</h1>
            <p className="text-sm text-gray-500">
              {references.length} {references.length === 1 ? 'reference' : 'references'}
            </p>
          </div>
        </div>

        <div className="flex-1 max-w-lg mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search references..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <Select
            value={currentStyle}
            onChange={(e) => setStyle(e.target.value)}
            options={styleOptions}
            className="min-w-[140px]"
          />

          <Button
            variant="outline"
            onClick={onExportClick}
            icon={Download}
            disabled={references.length === 0}
          >
            Export
          </Button>

          <Button
            variant="ghost"
            onClick={onSettingsClick}
            icon={Settings}
            className="p-2"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
