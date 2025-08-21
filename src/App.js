import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Settings, Check, X } from 'lucide-react';
import TableForm from './components/TableForm';
import WordExporter from './components/WordExporter';

const App = () => {
  const [expandedSections, setExpandedSections] = useState({ 
    standard: true, 
    population: true 
  });
  const [activeTable, setActiveTable] = useState(null);
  const [tableData, setTableData] = useState({});
  const [completedTables, setCompletedTables] = useState({});
  const [projectInfo, setProjectInfo] = useState({
    title: '',
    location: '',
    date: '',
    description: ''
  });

  // Standard reference tables that can just be included
  const standardTables = {
    1: { title: 'Clases de capacidad de uso de suelo', included: false },
    2: { title: 'Escala cualitativa de capacidad para sustentar biodiversidad', included: false },
    3: { title: 'Relación entre criterio y limitante de capacidad para sustentar biodiversidad', included: false },
    4: { title: 'Relación entre limitantes y clase de capacidad para sustentar biodiversidad', included: false },
    5: { title: 'Determinación de erodabilidad del suelo', included: false },
    6: { title: 'Riesgo de erosión según pendiente', included: false },
    7: { title: 'Desprotección a la erosión por cobertura vegetal', included: false },
    10: { title: 'Superficie aproximada por clase de uso de suelo en la provincia', included: false },
    12: { title: 'Intensidad de muestreo requerida', included: true }, // Usually required
    13: { title: 'Intensidad de muestreo utilizada', included: true }, // Usually required
  };

  // Tables that need to be populated with project data
  const populationTables = {
    8: { title: 'Coordenadas de referencia para la ubicación del proyecto', completed: false, required: true },
    9: { title: 'Coordenadas de referencia para la ubicación del polígono', completed: false, required: false },
    11: { title: 'Unidades homogénea de suelo', completed: false, required: true },
    14: { title: 'Punto de observación y sus coordenadas UTM', completed: false, required: true },
    15: { title: 'Características físicas y morfológicas del pedón y perfil de la calicata 1', completed: false, required: true },
    16: { title: 'Características físicas y morfológicas del pedón y perfil de la calicata 2', completed: false, required: false },
    17: { title: 'Criterios de aproximación para cada punto de observación', completed: false, required: true },
    18: { title: 'Resultados de laboratorio para textura y clase textural', completed: false, required: true },
    19: { title: 'Clase textural en categoría amplia y subcategoría', completed: false, required: true },
    20: { title: 'Resultados de laboratorio – retención de humedad', completed: false, required: true },
    21: { title: 'Agua aprovechable por punto de observación, horizonte y perfil', completed: false, required: true },
    22: { title: 'Agua aprovechable por punto de observación bajo distintas condiciones', completed: false, required: false },
    23: { title: 'Clase de pedregosidad subsuperficial en el perfil', completed: false, required: true },
    24: { title: 'Clase de erosión en los puntos de observación', completed: false, required: true },
    25: { title: 'Velocidad del viento por mes para el año 2024 en estación aeropuerto', completed: false, required: false },
    26: { title: 'Criterios de definición para cada punto de observación', completed: false, required: true },
    27: { title: 'Salinidad por punto de observación y horizonte del perfil', completed: false, required: true },
    28: { title: 'Sodicidad por punto de observación', completed: false, required: true },
    29: { title: 'Clase de alcalinidad por punto de observación', completed: false, required: true },
    30: { title: 'Criterios especiales para cada punto de observación', completed: false, required: true },
    31: { title: 'Clases de capacidad de uso de suelo para cada punto de observación, según SAG (2011)', completed: false, required: true },
    32: { title: 'Unidades cartográficas de suelo identificadas en el proyecto', completed: false, required: true },
    33: { title: 'Unidades cartográficas de suelo y limitantes del suelo para sustentar biodiversidad', completed: false, required: false },
    34: { title: 'Unidades cartográficas de suelo y categoría para sustentar biodiversidad', completed: false, required: false },
    35: { title: 'Erosión actual en las distintas UCS', completed: false, required: false }
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const toggleStandardTable = (tableId) => {
    setCompletedTables(prev => ({
      ...prev,
      [tableId]: !prev[tableId]
    }));
  };

  const openTableForm = (tableId) => {
    setActiveTable(tableId);
  };

  const closeTableForm = () => {
    setActiveTable(null);
  };

  const saveTableData = (tableId, data) => {
    setTableData(prev => ({ ...prev, [tableId]: data }));
    setCompletedTables(prev => ({ ...prev, [tableId]: true }));
    closeTableForm();
  };

  const getTableStats = () => {
    const standardIncluded = Object.values(standardTables).filter(t => completedTables[t.id] || t.included).length;
    const populationCompleted = Object.values(populationTables).filter(t => completedTables[t.id]).length;
    const requiredCompleted = Object.values(populationTables).filter(t => t.required && completedTables[t.id]).length;
    const totalRequired = Object.values(populationTables).filter(t => t.required).length;
    
    return {
      standardIncluded,
      populationCompleted,
      requiredCompleted,
      totalRequired,
      totalTables: standardIncluded + populationCompleted
    };
  };

  const stats = getTableStats();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-lg">
          {/* Header */}
          <div className="bg-blue-600 text-white p-6 rounded-t-lg">
            <h1 className="text-2xl font-bold">
              Creación de Reportes
            </h1>
            <p className="mt-2 opacity-90">Delegado de Protección de Datos - Selección rápida de tablas y generación de reportes</p>
          </div>

          {/* Project Info Form */}
          <div className="p-6 border-b bg-gray-50">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <input
                type="text"
                placeholder="Título del proyecto"
                value={projectInfo.title}
                onChange={(e) => setProjectInfo(prev => ({ ...prev, title: e.target.value }))}
                className="p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="text"
                placeholder="Ubicación"
                value={projectInfo.location}
                onChange={(e) => setProjectInfo(prev => ({ ...prev, location: e.target.value }))}
                className="p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="date"
                value={projectInfo.date}
                onChange={(e) => setProjectInfo(prev => ({ ...prev, date: e.target.value }))}
                className="p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descripción breve del proyecto (Sección 1.1):
              </label>
              <textarea
                value={projectInfo.description}
                onChange={(e) => setProjectInfo(prev => ({ ...prev, description: e.target.value }))}
                rows={4}
                className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ingrese una descripción breve del proyecto..."
              />
            </div>
          </div>

          {/* Stats */}
          <div className="p-6 border-b">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-600">{stats.totalTables}</div>
                <div className="text-sm text-blue-800">Total Tablas</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-green-600">{stats.standardIncluded}</div>
                <div className="text-sm text-green-800">Referencia</div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-yellow-600">{stats.populationCompleted}</div>
                <div className="text-sm text-yellow-800">Pobladas</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-purple-600">{stats.requiredCompleted}/{stats.totalRequired}</div>
                <div className="text-sm text-purple-800">Requeridas</div>
              </div>
            </div>
          </div>

          <div className="p-6">
            {/* Standard Tables Section */}
            <div className="mb-8">
              <div 
                className="flex items-center justify-between cursor-pointer mb-4 p-3 bg-blue-50 rounded-lg"
                onClick={() => toggleSection('standard')}
              >
                <div className="flex items-center gap-2">
                  {expandedSections.standard ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                  <div className="w-5 h-5 bg-blue-600 rounded"></div>
                  <h2 className="text-lg font-semibold text-blue-800">Tablas de Referencia Estándar</h2>
                  <span className="bg-blue-200 text-blue-800 px-2 py-1 rounded-full text-sm">
                    {stats.standardIncluded}/10 incluidas
                  </span>
                </div>
              </div>

              {expandedSections.standard && (
                <div className="grid grid-cols-1 gap-2 max-h-96 overflow-y-auto">
                  {Object.entries(standardTables).map(([id, table]) => (
                    <div
                      key={id}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        completedTables[id] || table.included
                          ? 'bg-green-50 border-green-200' 
                          : 'bg-white border-gray-200 hover:bg-gray-50'
                      }`}
                      onClick={() => toggleStandardTable(id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-blue-600">Tabla {id}</span>
                            {(completedTables[id] || table.included) && <Check className="w-4 h-4 text-green-600" />}
                          </div>
                          <div className="text-sm text-gray-600 mt-1">{table.title}</div>
                        </div>
                        <div className="text-xs text-gray-500">
                          {(completedTables[id] || table.included) ? 'Incluida' : 'Click para incluir'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Population Tables Section */}
            <div className="mb-8">
              <div 
                className="flex items-center justify-between cursor-pointer mb-4 p-3 bg-orange-50 rounded-lg"
                onClick={() => toggleSection('population')}
              >
                <div className="flex items-center gap-2">
                  {expandedSections.population ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                  <Settings className="w-5 h-5 text-orange-600" />
                  <h2 className="text-lg font-semibold text-orange-800">Tablas que Requieren Datos del Proyecto</h2>
                  <span className="bg-orange-200 text-orange-800 px-2 py-1 rounded-full text-sm">
                    {stats.populationCompleted}/24 completadas
                  </span>
                </div>
              </div>

              {expandedSections.population && (
                <div className="grid grid-cols-1 gap-2 max-h-96 overflow-y-auto">
                  {Object.entries(populationTables).map(([id, table]) => (
                    <div
                      key={id}
                      className={`p-3 border rounded-lg transition-colors ${
                        completedTables[id]
                          ? 'bg-green-50 border-green-200' 
                          : table.required 
                            ? 'bg-red-50 border-red-200' 
                            : 'bg-white border-gray-200'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-blue-600">Tabla {id}</span>
                            {table.required && (
                              <span className="text-xs bg-red-100 text-red-600 px-1 py-0.5 rounded">REQUERIDA</span>
                            )}
                            {completedTables[id] && <Check className="w-4 h-4 text-green-600" />}
                          </div>
                          <div className="text-sm text-gray-600 mt-1">{table.title}</div>
                          {tableData[id] && (
                            <div className="text-xs text-green-600 mt-1">✓ Datos guardados</div>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => openTableForm(id)}
                            className={`px-3 py-1 text-xs rounded ${
                              completedTables[id]
                                ? 'bg-blue-500 text-white hover:bg-blue-600' 
                                : 'bg-orange-500 text-white hover:bg-orange-600'
                            }`}
                          >
                            {completedTables[id] ? 'Editar' : 'Poblar'}
                          </button>
                          {completedTables[id] && (
                            <button
                              onClick={() => {
                                setCompletedTables(prev => ({ ...prev, [id]: false }));
                                setTableData(prev => {
                                  const newData = { ...prev };
                                  delete newData[id];
                                  return newData;
                                });
                              }}
                              className="px-3 py-1 text-xs bg-gray-500 text-white rounded hover:bg-gray-600"
                            >
                              Desmarcar
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-6 border-t">
              <div className="text-sm text-gray-600">
                {stats.requiredCompleted < stats.totalRequired && (
                  <span className="text-red-600 font-medium">
                    ⚠️ {stats.totalRequired - stats.requiredCompleted} tablas requeridas pendientes
                  </span>
                )}
                {stats.requiredCompleted === stats.totalRequired && (
                  <span className="text-green-600 font-medium">
                    ✅ Todas las tablas requeridas están completadas
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <WordExporter
                  projectInfo={projectInfo}
                  standardTables={standardTables}
                  populationTables={populationTables}
                  tableData={tableData}
                  completedTables={completedTables}
                />
                <button
                  disabled={stats.totalTables === 0}
                  className={`px-6 py-2 rounded-md font-medium ${
                    stats.totalTables > 0
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Generar Reporte ({stats.totalTables} tablas)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Table Form Modal */}
      {activeTable && (
        <TableForm
          tableId={activeTable}
          tableTitle={populationTables[activeTable]?.title}
          onSave={saveTableData}
          onClose={closeTableForm}
          initialData={tableData[activeTable]}
        />
      )}
    </div>
  );
};

export default App;
