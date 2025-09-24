import React from 'react';
import { Check, Info } from 'lucide-react';
import { CITATION_STYLES } from '../../utils/constants';

const StyleSelector = ({
  selectedStyle,
  onStyleChange,
  showDescription = false,
  layout = 'grid' // 'grid', 'dropdown', 'tabs'
}) => {
  const styles = [
    {
      value: CITATION_STYLES.APA,
      name: 'APA',
      fullName: 'American Psychological Association',
      description: 'Commonly used in psychology, education, and social sciences. Uses author-date format.',
      example: 'Smith, J. (2023). Title of work. Publisher.',
      fields: ['Author-date format', 'Reference list', 'DOI when available'],
      color: 'blue'
    },
    {
      value: CITATION_STYLES.MLA,
      name: 'MLA',
      fullName: 'Modern Language Association', 
      description: 'Commonly used in literature, arts, and humanities. Uses author-page format.',
      example: 'Smith, John. "Title of Work." Publisher, 2023.',
      fields: ['Author-page format', 'Works Cited', 'No DOI required'],
      color: 'green'
    },
    {
      value: CITATION_STYLES.CHICAGO,
      name: 'Chicago',
      fullName: 'Chicago Manual of Style',
      description: 'Used in history, literature, and the arts. Supports both notes and author-date.',
      example: 'Smith, John. Title of Work. Publisher, 2023.',
      fields: ['Bibliography format', 'Footnotes/endnotes', 'Full publication info'],
      color: 'purple'
    },
    {
      value: CITATION_STYLES.IEEE,
      name: 'IEEE',
      fullName: 'Institute of Electrical and Electronics Engineers',
      description: 'Used in engineering and computer science. Uses numbered references.',
      example: 'J. Smith, "Title of work," Publisher, 2023.',
      fields: ['Numbered references', 'Abbreviated format', 'Technical focus'],
      color: 'red'
    }
  ];

  const colorClasses = {
    blue: {
      border: 'border-blue-200',
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      selected: 'border-blue-500 bg-blue-100'
    },
    green: {
      border: 'border-green-200', 
      bg: 'bg-green-50',
      text: 'text-green-700',
      selected: 'border-green-500 bg-green-100'
    },
    purple: {
      border: 'border-purple-200',
      bg: 'bg-purple-50', 
      text: 'text-purple-700',
      selected: 'border-purple-500 bg-purple-100'
    },
    red: {
      border: 'border-red-200',
      bg: 'bg-red-50',
      text: 'text-red-700', 
      selected: 'border-red-500 bg-red-100'
    }
  };

  if (layout === 'dropdown') {
    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Citation Style
        </label>
        <select
          value={selectedStyle}
          onChange={(e) => onStyleChange(e.target.value)}
          className="input-field"
        >
          {styles.map(style => (
            <option key={style.value} value={style.value}>
              {style.name} - {style.fullName}
            </option>
          ))}
        </select>
        {showDescription && (
          <p className="text-sm text-gray-600">
            {styles.find(s => s.value === selectedStyle)?.description}
          </p>
        )}
      </div>
    );
  }

  if (layout === 'tabs') {
    return (
      <div className="space-y-4">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {styles.map(style => (
              <button
                key={style.value}
                onClick={() => onStyleChange(style.value)}
                className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  selectedStyle === style.value
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {style.name}
              </button>
            ))}
          </nav>
        </div>
        {showDescription && (
          <div className="bg-gray-50 rounded-lg p-4">
            {styles.filter(s => s.value === selectedStyle).map(style => (
              <div key={style.value}>
                <h3 className="font-medium text-gray-900">{style.fullName}</h3>
                <p className="text-sm text-gray-600 mt-1">{style.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-gray-900">Choose Citation Style</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {styles.map(style => {
          const colors = colorClasses[style.color];
          const isSelected = selectedStyle === style.value;
          
          return (
            <button
              key={style.value}
              onClick={() => onStyleChange(style.value)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                isSelected 
                  ? `${colors.selected} ${colors.text}` 
                  : `${colors.border} hover:${colors.bg} ${colors.text}`
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-semibold text-lg">{style.name}</h4>
                    {isSelected && <Check className="w-5 h-5" />}
                  </div>
                  <p className="text-sm font-medium mb-2">{style.fullName}</p>
                  <p className="text-xs mb-3">{style.description}</p>
                  
                  {showDescription && (
                    <>
                      <div className="mb-3">
                        <p className="text-xs font-medium mb-1">Example:</p>
                        <p className="text-xs font-mono bg-white bg-opacity-50 p-2 rounded">
                          {style.example}
                        </p>
                      </div>
                      
                      <div className="space-y-1">
                        {style.fields.map((field, index) => (
                          <div key={index} className="flex items-center space-x-1">
                            <div className="w-1 h-1 bg-current rounded-full"></div>
                            <span className="text-xs">{field}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
                
                {!showDescription && (
                  <Info className="w-4 h-4 opacity-50" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default StyleSelector;
