import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { getSizeFitGuide } from '@shared/sizeFitGuides';
import { Button } from '@/components/ui/button';

interface SizeFitGuideProps {
  productId: number;
}

export function SizeFitGuide({ productId }: SizeFitGuideProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const fitGuide = getSizeFitGuide(productId);

  if (!fitGuide) {
    return null;
  }

  return (
    <div className="w-full border border-border rounded-lg overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-accent/5 transition-colors"
      >
        <div className="text-left">
          <h3 className="font-semibold text-foreground">Size & Fit Guide</h3>
          <p className="text-sm text-muted-foreground">{fitGuide.description}</p>
        </div>
        <ChevronDown
          className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
        />
      </button>

      {isExpanded && (
        <div className="border-t border-border px-6 py-6 space-y-6">
          {/* Size Chart */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Size Chart</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 font-semibold">Size</th>
                    <th className="text-left py-2 px-3 font-semibold">Waist</th>
                    <th className="text-left py-2 px-3 font-semibold">Length</th>
                    <th className="text-left py-2 px-3 font-semibold">Inseam</th>
                    <th className="text-left py-2 px-3 font-semibold">Fit</th>
                  </tr>
                </thead>
                <tbody>
                  {fitGuide.sizeChart.map((row, idx) => (
                    <tr key={idx} className="border-b border-border/50 hover:bg-accent/5">
                      <td className="py-2 px-3 font-medium">{row.size}</td>
                      <td className="py-2 px-3">{row.waist}</td>
                      <td className="py-2 px-3">{row.length}</td>
                      <td className="py-2 px-3">{row.inseam}</td>
                      <td className="py-2 px-3 text-muted-foreground">{row.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Fit Descriptions */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Fit Types</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(fitGuide.fitDescriptions).map(([fitType, description]) => (
                description !== 'Not available for this style' && (
                  <div key={fitType} className="p-4 bg-accent/5 rounded-lg">
                    <h5 className="font-semibold text-foreground capitalize mb-2">
                      {fitType} Fit
                    </h5>
                    <p className="text-sm text-muted-foreground">{description}</p>
                  </div>
                )
              ))}
            </div>
          </div>

          {/* Measurement Tips */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">How to Measure</h4>
            <ul className="space-y-3">
              {fitGuide.measurementTips.map((tip, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-primary font-semibold min-w-fit">•</span>
                  <span className="text-sm text-muted-foreground">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Care Instructions */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Care Instructions</h4>
            <ul className="space-y-3">
              {fitGuide.careInstructions.map((instruction, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-primary font-semibold min-w-fit">•</span>
                  <span className="text-sm text-muted-foreground">{instruction}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Size Recommendation */}
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
            <p className="text-sm text-foreground">
              <span className="font-semibold">Need help choosing?</span> Our size guides are based on standard measurements. If you're between sizes, we recommend sizing up for comfort. Contact our team for personalized assistance.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
