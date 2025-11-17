import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Activity, AlertCircle, CheckCircle } from "lucide-react";
import { calculateIMC, getCategoryColor, getCategoryBgColor, type IMCResult } from "@/lib/imcCalculator";

export default function Home() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState<IMCResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCalculateIMC = () => {
    // Validação de entrada
    if (!weight || !height) {
      toast.error("Por favor, preencha todos os campos");
      return;
    }

    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);

    setLoading(true);

    // Simular processamento
    setTimeout(() => {
      try {
        const imcResult = calculateIMC(weightNum, heightNum);
        setResult(imcResult);
        toast.success(`IMC calculado: ${imcResult.imc}`);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Erro ao calcular IMC";
        toast.error(errorMessage);
      } finally {
        setLoading(false);
      }
    }, 500);
  };

  const handleReset = () => {
    setWeight("");
    setHeight("");
    setResult(null);
    toast.info("Formulário limpo");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCalculateIMC();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6" />
            <div>
              <CardTitle>Calculadora de IMC</CardTitle>
              <CardDescription className="text-blue-100">
                Calcule seu Índice de Massa Corporal
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          <div className="space-y-4">
            {/* Campo de Peso */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Peso (kg)
              </label>
              <Input
                type="number"
                placeholder="Ex: 70"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                onKeyPress={handleKeyPress}
                step="0.1"
                min="0"
                className="w-full"
              />
            </div>

            {/* Campo de Altura */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Altura (m)
              </label>
              <Input
                type="number"
                placeholder="Ex: 1.75"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                onKeyPress={handleKeyPress}
                step="0.01"
                min="0"
                className="w-full"
              />
            </div>

            {/* Botões de Ação */}
            <div className="flex gap-2 pt-2">
              <Button
                onClick={handleCalculateIMC}
                disabled={loading}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                {loading ? "Calculando..." : "Calcular IMC"}
              </Button>
              <Button
                onClick={handleReset}
                variant="outline"
                className="flex-1"
              >
                Limpar
              </Button>
            </div>

            {/* Resultado */}
            {result && (
              <div className={`mt-6 p-4 rounded-lg border-2 ${getCategoryBgColor(result.category)} border-gray-300`}>
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-2">Seu IMC</p>
                  <p className="text-4xl font-bold text-blue-600 mb-3">{result.imc}</p>
                  <p className={`text-lg font-semibold ${getCategoryColor(result.category)}`}>
                    {result.classification}
                  </p>
                </div>

                {/* Risco à Saúde */}
                <div className="mt-4 pt-4 border-t border-gray-300 flex items-start gap-2">
                  {result.category === "normal" ? (
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-xs font-semibold text-gray-700 mb-1">Informação de Saúde:</p>
                    <p className="text-xs text-gray-600">{result.healthRisk}</p>
                  </div>
                </div>

                {/* Tabela de Referência */}
                <div className="mt-4 pt-4 border-t border-gray-300">
                  <p className="text-xs font-semibold text-gray-700 mb-2">Tabela de Referência (OMS):</p>
                  <div className="text-xs text-gray-600 space-y-1">
                    <p>• Abaixo do peso: IMC &lt; 18,5</p>
                    <p>• Peso normal: 18,5 - 24,9</p>
                    <p>• Sobrepeso: 25,0 - 29,9</p>
                    <p>• Obesidade I: 30,0 - 34,9</p>
                    <p>• Obesidade II: 35,0 - 39,9</p>
                    <p>• Obesidade III: ≥ 40,0</p>
                  </div>
                </div>
              </div>
            )}

            {/* Informações Gerais */}
            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-xs text-blue-800">
                <strong>Dica:</strong> O IMC é um indicador geral de saúde. Para uma avaliação completa, consulte um profissional de saúde.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
