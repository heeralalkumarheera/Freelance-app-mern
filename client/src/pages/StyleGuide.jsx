import React, { useState } from 'react';

const StyleGuide = () => {
  const [selectedComponent, setSelectedComponent] = useState('buttons');

  const components = {
    buttons: {
      name: 'Buttons',
      examples: [
        {
          name: 'Primary Button',
          code: '<button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-full hover:shadow-lg hover:-translate-y-1 transition-all">Primary</button>',
          preview: <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-full hover:shadow-lg hover:-translate-y-1 transition-all">Primary</button>
        },
        {
          name: 'Secondary Button',
          code: '<button className="px-6 py-3 bg-white dark:bg-gray-800 border-2 border-blue-500 text-blue-600 dark:text-blue-400 font-bold rounded-full hover:bg-blue-50 dark:hover:bg-gray-700 transition-all">Secondary</button>',
          preview: <button className="px-6 py-3 bg-white dark:bg-gray-800 border-2 border-blue-500 text-blue-600 dark:text-blue-400 font-bold rounded-full hover:bg-blue-50 dark:hover:bg-gray-700 transition-all">Secondary</button>
        },
        {
          name: 'Danger Button',
          code: '<button className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold rounded-full hover:shadow-lg transition-all">Delete</button>',
          preview: <button className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold rounded-full hover:shadow-lg transition-all">Delete</button>
        },
        {
          name: 'Success Button',
          code: '<button className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-full hover:shadow-lg transition-all">Approve</button>',
          preview: <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-full hover:shadow-lg transition-all">Approve</button>
        }
      ]
    },
    cards: {
      name: 'Cards',
      examples: [
        {
          name: 'Basic Card',
          preview: <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Card Title</h3>
            <p className="text-gray-600 dark:text-gray-400">This is a basic card component</p>
          </div>
        },
        {
          name: 'Stats Card',
          preview: <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border-l-4 border-blue-500 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-2">💰</div>
            <h3 className="text-gray-600 dark:text-gray-400 font-medium mb-2">Total Earnings</h3>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">$5,240</p>
          </div>
        },
        {
          name: 'Feature Card',
          preview: <div className="bg-gradient-to-br from-blue-50 dark:from-blue-900/20 to-indigo-50 dark:to-indigo-900/20 p-8 rounded-2xl border border-blue-100 dark:border-blue-800 hover:shadow-lg transition-all">
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Fast & Easy</h3>
            <p className="text-gray-600 dark:text-gray-400">Post jobs or apply in minutes with our intuitive interface</p>
          </div>
        }
      ]
    },
    badges: {
      name: 'Badges & Tags',
      examples: [
        {
          name: 'Status Badges',
          preview: <div className="space-y-3">
            <div className="flex gap-3 flex-wrap">
              <span className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 px-4 py-2 rounded-full font-semibold text-sm">✓ Active</span>
              <span className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 px-4 py-2 rounded-full font-semibold text-sm">⏳ Pending</span>
              <span className="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 px-4 py-2 rounded-full font-semibold text-sm">✕ Rejected</span>
              <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 px-4 py-2 rounded-full font-semibold text-sm">★ Featured</span>
            </div>
          </div>
        },
        {
          name: 'Skill Tags',
          preview: <div className="flex gap-2 flex-wrap">
            {['React', 'Node.js', 'MongoDB', 'Tailwind', 'Git'].map(tag => (
              <span key={tag} className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-1 rounded-lg text-sm font-medium">
                {tag}
              </span>
            ))}
          </div>
        }
      ]
    },
    typography: {
      name: 'Typography',
      examples: [
        {
          name: 'Headings',
          preview: <div className="space-y-4">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white">Heading 1</h1>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">Heading 2</h2>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">Heading 3</h3>
            <h4 className="text-2xl font-bold text-gray-900 dark:text-white">Heading 4</h4>
          </div>
        },
        {
          name: 'Text Variants',
          preview: <div className="space-y-3">
            <p className="text-lg text-gray-900 dark:text-white font-semibold">Semibold Large Text</p>
            <p className="text-base text-gray-600 dark:text-gray-400">Regular text with neutral color</p>
            <p className="text-sm text-gray-500 dark:text-gray-500">Small secondary text</p>
            <p className="text-xs text-gray-400 dark:text-gray-600 uppercase tracking-wider">Extra small caption</p>
          </div>
        }
      ]
    },
    forms: {
      name: 'Form Elements',
      examples: [
        {
          name: 'Input Fields',
          preview: <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
              <input type="email" placeholder="example@domain.com" className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message</label>
              <textarea placeholder="Your message..." className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" rows="3"></textarea>
            </div>
          </div>
        },
        {
          name: 'Checkbox & Radio',
          preview: <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
              <span className="text-gray-700 dark:text-gray-300">I agree to the terms</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="option" className="w-5 h-5 rounded-full border-gray-300 text-blue-600 focus:ring-blue-500" />
              <span className="text-gray-700 dark:text-gray-300">Option One</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="option" className="w-5 h-5 rounded-full border-gray-300 text-blue-600 focus:ring-blue-500" />
              <span className="text-gray-700 dark:text-gray-300">Option Two</span>
            </label>
          </div>
        }
      ]
    },
    colors: {
      name: 'Color Palette',
      examples: [
        {
          name: 'Primary Colors',
          preview: <div className="grid grid-cols-5 gap-4">
            <div className="space-y-2">
              <div className="w-full aspect-square bg-blue-50 rounded-lg"></div>
              <p className="text-xs text-center text-gray-600 dark:text-gray-400">50</p>
            </div>
            <div className="space-y-2">
              <div className="w-full aspect-square bg-blue-300 rounded-lg"></div>
              <p className="text-xs text-center text-gray-600 dark:text-gray-400">300</p>
            </div>
            <div className="space-y-2">
              <div className="w-full aspect-square bg-blue-500 rounded-lg"></div>
              <p className="text-xs text-center text-gray-600 dark:text-gray-400">500</p>
            </div>
            <div className="space-y-2">
              <div className="w-full aspect-square bg-blue-700 rounded-lg"></div>
              <p className="text-xs text-center text-white dark:text-gray-200">700</p>
            </div>
            <div className="space-y-2">
              <div className="w-full aspect-square bg-blue-900 rounded-lg"></div>
              <p className="text-xs text-center text-white dark:text-gray-200">900</p>
            </div>
          </div>
        }
      ]
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-2">Design System</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-12">FreelanceHub Component Library & Style Guide</p>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sticky top-20 space-y-2">
              {Object.entries(components).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => setSelectedComponent(key)}
                  className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${
                    selectedComponent === key
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  {value.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {components[selectedComponent].examples.map((example, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-100 dark:border-gray-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{example.name}</h2>
                
                {/* Preview */}
                <div className="bg-gray-50 dark:bg-gray-950 rounded-lg p-8 mb-6 border border-gray-200 dark:border-gray-700">
                  {example.preview}
                </div>

                {/* Code */}
                {example.code && (
                  <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                    <pre className="text-gray-100 text-sm font-mono">{example.code}</pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyleGuide;
