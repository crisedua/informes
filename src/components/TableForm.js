import React, { useState } from 'react';
import { X, Check, Plus } from 'lucide-react';

const TableForm = ({ tableId, tableTitle, onSave, onClose, initialData }) => {
  const [formType, setFormType] = useState('generic');
  const [data, setData] = useState(initialData || {});

  // Determine form type based on table ID
  React.useEffect(() => {
    // Convert tableId to number to ensure proper comparison
    const numericTableId = parseInt(tableId, 10);
    
    if (numericTableId === 8) setFormType('coordinates');
    else if (numericTableId === 9) setFormType('polygon');
    else if (numericTableId === 11) setFormType('soilUnits');
    else if (numericTableId === 14) setFormType('observationPoints');
    else if (numericTableId === 15 || numericTableId === 16) setFormType('calicata');
    else if (numericTableId === 20) setFormType('waterRetention');
    else if (numericTableId === 30) setFormType('specialCriteria');
    else setFormType('generic');
    
    // Debug output
    console.log('Table ID:', numericTableId, 'Form Type:', 
      numericTableId === 9 ? 'polygon' : 
      numericTableId === 8 ? 'coordinates' : 
      numericTableId === 11 ? 'soilUnits' : 
      numericTableId === 14 ? 'observationPoints' : 
      numericTableId === 15 || numericTableId === 16 ? 'calicata' : 
      numericTableId === 20 ? 'waterRetention' : 
      numericTableId === 30 ? 'specialCriteria' : 
      'generic'
    );
  }, [tableId]);

  const handleSave = () => {
    onSave(tableId, data);
  };

  const renderGenericForm = () => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Datos/Notas para esta tabla:
      </label>
      <textarea
        value={data.notes || ''}
        onChange={(e) => setData({ ...data, notes: e.target.value })}
        rows={6}
        className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
        placeholder="Ingrese los datos necesarios para esta tabla o notas sobre su estado..."
      />
    </div>
  );

  const renderCoordinatesForm = () => {
    const coordinates = data.coordinates || [{ name: 'Ubicación referencial proyecto', este: '', sur: '' }];

    const addRow = () => {
      setData({
        ...data,
        coordinates: [...coordinates, { name: '', este: '', sur: '' }]
      });
    };

    const updateRow = (index, field, value) => {
      const newCoordinates = [...coordinates];
      newCoordinates[index][field] = value;
      setData({ ...data, coordinates: newCoordinates });
    };

    const removeRow = (index) => {
      setData({
        ...data,
        coordinates: coordinates.filter((_, i) => i !== index)
      });
    };

    return (
      <div className="mb-4">
        <h4 className="font-medium mb-3">Coordenadas de referencia:</h4>
        <div className="space-y-3">
          {coordinates.map((coord, index) => (
            <div key={index} className="grid grid-cols-4 gap-3 items-center p-3 border rounded">
              <input
                type="text"
                placeholder="Nombre del punto"
                value={coord.name}
                onChange={(e) => updateRow(index, 'name', e.target.value)}
                className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Coordenada Este"
                value={coord.este}
                onChange={(e) => updateRow(index, 'este', e.target.value)}
                className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Coordenada Sur"
                value={coord.sur}
                onChange={(e) => updateRow(index, 'sur', e.target.value)}
                className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={() => removeRow(index)}
                className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addRow}
          className="mt-3 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Agregar Coordenada
        </button>
      </div>
    );
  };

  const renderPolygonForm = () => {
    const polygonPoints = data.polygonPoints || [
      { punto1: 'A1', poligono1: '329507E - 6308825S', punto2: 'C1', poligono2: '329542E - 6308727S' },
      { punto1: 'B1', poligono1: '329449E - 6308840S', punto2: 'D1', poligono2: '329584E - 6308742S' }
    ];

    const addRow = () => {
      setData({
        ...data,
        polygonPoints: [...polygonPoints, { punto1: '', poligono1: '', punto2: '', poligono2: '' }]
      });
    };

    const updateRow = (index, field, value) => {
      const newPoints = [...polygonPoints];
      newPoints[index][field] = value;
      setData({ ...data, polygonPoints: newPoints });
    };

    const removeRow = (index) => {
      setData({
        ...data,
        polygonPoints: polygonPoints.filter((_, i) => i !== index)
      });
    };

    return (
      <div className="mb-4">
        <h4 className="font-medium mb-3">Coordenadas UTM WGS84 - Huso 19H:</h4>
        <div className="space-y-3">
          <div className="grid grid-cols-5 gap-3 items-center p-3 bg-blue-100 font-medium">
            <div className="text-center">Punto</div>
            <div className="text-center">Polígono 1</div>
            <div className="text-center">Punto</div>
            <div className="text-center">Polígono 2</div>
            <div></div>
          </div>
          
          {polygonPoints.map((point, index) => (
            <div key={index} className="grid grid-cols-5 gap-3 items-center p-3 border rounded">
              <input
                type="text"
                placeholder="A1"
                value={point.punto1}
                onChange={(e) => updateRow(index, 'punto1', e.target.value)}
                className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="329507E - 6308825S"
                value={point.poligono1}
                onChange={(e) => updateRow(index, 'poligono1', e.target.value)}
                className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="C1"
                value={point.punto2}
                onChange={(e) => updateRow(index, 'punto2', e.target.value)}
                className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="329542E - 6308727S"
                value={point.poligono2}
                onChange={(e) => updateRow(index, 'poligono2', e.target.value)}
                className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={() => removeRow(index)}
                className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addRow}
          className="mt-3 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Agregar Puntos
        </button>
        
        <div className="mt-4 text-sm text-gray-600">
          <p>Nota: Elaborado a partir de puntos georreferenciados en dispositivo GPS Garmin etrex vista.</p>
        </div>
      </div>
    );
  };

  const renderSoilUnitsForm = () => {
    const units = data.units || [
      { 
        uhs: '1', 
        clasificacionTaxonomica: 'Entisol (ST)\nFluvisol (WRB)', 
        serieSuelo: 'LHY', 
        claseCapacidadUso: 'III',
        usoReal: 'Silvicultura, praderas naturales',
        utilizacionSustentable: 'Cultivo moderado',
        superficie: '9,94 ha',
        representatividad: '51,21%'
      },
      { 
        uhs: '2', 
        clasificacionTaxonomica: 'Inceptisol (ST)\nFluvisol (WRB)', 
        serieSuelo: 'NNH', 
        claseCapacidadUso: 'III',
        usoReal: 'Silvicultura, praderas naturales',
        utilizacionSustentable: 'Cultivo Moderado',
        superficie: '4,34 ha',
        representatividad: '22,35%'
      },
      { 
        uhs: '3', 
        clasificacionTaxonomica: 'Inceptisol (ST)\nFluvisol (WRB)', 
        serieSuelo: 'LHN', 
        claseCapacidadUso: 'II',
        usoReal: 'Praderas naturales',
        utilizacionSustentable: 'Cultivo intensivo',
        superficie: '5,13 ha',
        representatividad: '26,42%'
      }
    ];

    const addRow = () => {
      setData({
        ...data,
        units: [...units, { 
          uhs: '', 
          clasificacionTaxonomica: '', 
          serieSuelo: '', 
          claseCapacidadUso: '',
          usoReal: '',
          utilizacionSustentable: '',
          superficie: '',
          representatividad: ''
        }]
      });
    };

    const updateRow = (index, field, value) => {
      const newUnits = [...units];
      newUnits[index][field] = value;
      setData({ ...data, units: newUnits });
    };

    const removeRow = (index) => {
      setData({
        ...data,
        units: units.filter((_, i) => i !== index)
      });
    };

    return (
      <div className="mb-4">
        <h4 className="font-medium mb-3">Unidades homogéneas de suelo:</h4>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-blue-500 text-white">
                <th className="border border-blue-600 p-2 text-center">UHS</th>
                <th className="border border-blue-600 p-2 text-center">Clasificación taxonómica</th>
                <th className="border border-blue-600 p-2 text-center">Serie de suelo</th>
                <th className="border border-blue-600 p-2 text-center">Clase capacidad de uso</th>
                <th className="border border-blue-600 p-2 text-center">Uso real</th>
                <th className="border border-blue-600 p-2 text-center">Utilización sustentable potencial</th>
                <th className="border border-blue-600 p-2 text-center">Superficie</th>
                <th className="border border-blue-600 p-2 text-center">Representatividad</th>
                <th className="border border-blue-600 p-2 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {units.map((unit, index) => (
                <tr key={index} className="bg-white">
                  <td className="border border-gray-300 p-2">
                    <input
                      type="text"
                      value={unit.uhs}
                      onChange={(e) => updateRow(index, 'uhs', e.target.value)}
                      className="w-full p-1 border rounded"
                    />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <textarea
                      value={unit.clasificacionTaxonomica}
                      onChange={(e) => updateRow(index, 'clasificacionTaxonomica', e.target.value)}
                      className="w-full p-1 border rounded"
                      rows={2}
                    />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <input
                      type="text"
                      value={unit.serieSuelo}
                      onChange={(e) => updateRow(index, 'serieSuelo', e.target.value)}
                      className="w-full p-1 border rounded"
                    />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <input
                      type="text"
                      value={unit.claseCapacidadUso}
                      onChange={(e) => updateRow(index, 'claseCapacidadUso', e.target.value)}
                      className="w-full p-1 border rounded"
                    />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <textarea
                      value={unit.usoReal}
                      onChange={(e) => updateRow(index, 'usoReal', e.target.value)}
                      className="w-full p-1 border rounded"
                      rows={2}
                    />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <input
                      type="text"
                      value={unit.utilizacionSustentable}
                      onChange={(e) => updateRow(index, 'utilizacionSustentable', e.target.value)}
                      className="w-full p-1 border rounded"
                    />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <input
                      type="text"
                      value={unit.superficie}
                      onChange={(e) => updateRow(index, 'superficie', e.target.value)}
                      className="w-full p-1 border rounded"
                    />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <input
                      type="text"
                      value={unit.representatividad}
                      onChange={(e) => updateRow(index, 'representatividad', e.target.value)}
                      className="w-full p-1 border rounded"
                    />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <button
                      onClick={() => removeRow(index)}
                      className="bg-red-500 text-white p-1 rounded hover:bg-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <button
          onClick={addRow}
          className="mt-3 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Agregar Unidad
        </button>
      </div>
    );
  };

  const renderObservationPointsForm = () => {
    const points = data.points || [{ calicata: 'Calicata 1', este: '', sur: '', zona: '19S' }];

    const addRow = () => {
      setData({
        ...data,
        points: [...points, { calicata: '', este: '', sur: '', zona: '19S' }]
      });
    };

    const updateRow = (index, field, value) => {
      const newPoints = [...points];
      newPoints[index][field] = value;
      setData({ ...data, points: newPoints });
    };

    const removeRow = (index) => {
      setData({
        ...data,
        points: points.filter((_, i) => i !== index)
      });
    };

    return (
      <div className="mb-4">
        <h4 className="font-medium mb-3">Puntos de observación:</h4>
        <div className="space-y-3">
          {points.map((point, index) => (
            <div key={index} className="grid grid-cols-5 gap-3 items-center p-3 border rounded">
              <input
                type="text"
                placeholder="Calicata"
                value={point.calicata}
                onChange={(e) => updateRow(index, 'calicata', e.target.value)}
                className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Este"
                value={point.este}
                onChange={(e) => updateRow(index, 'este', e.target.value)}
                className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Sur"
                value={point.sur}
                onChange={(e) => updateRow(index, 'sur', e.target.value)}
                className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
              />
              <select
                value={point.zona}
                onChange={(e) => updateRow(index, 'zona', e.target.value)}
                className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
              >
                <option value="19S">19S</option>
                <option value="18S">18S</option>
                <option value="17S">17S</option>
              </select>
              <button
                onClick={() => removeRow(index)}
                className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addRow}
          className="mt-3 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Agregar Punto
        </button>
      </div>
    );
  };

  const renderCalicataForm = () => {
    const calicata = data.calicata || {
      ubicacion: '',
      coordenadas: { este: '', sur: '' },
      horizontes: [{ nombre: 'C1', profundidadInicio: 0, profundidadFin: 0, color: '', textura: '', estructura: '', consistencia: '' }]
    };

    const addHorizonte = () => {
      setData({
        ...data,
        calicata: {
          ...calicata,
          horizontes: [...calicata.horizontes, { nombre: '', profundidadInicio: 0, profundidadFin: 0, color: '', textura: '', estructura: '', consistencia: '' }]
        }
      });
    };

    const updateHorizonte = (index, field, value) => {
      const newHorizontes = [...calicata.horizontes];
      newHorizontes[index][field] = value;
      setData({
        ...data,
        calicata: { ...calicata, horizontes: newHorizontes }
      });
    };

    const removeHorizonte = (index) => {
      setData({
        ...data,
        calicata: {
          ...calicata,
          horizontes: calicata.horizontes.filter((_, i) => i !== index)
        }
      });
    };

    return (
      <div className="mb-4">
        <div className="mb-4 grid grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Ubicación de la calicata"
            value={calicata.ubicacion}
            onChange={(e) => setData({
              ...data,
              calicata: { ...calicata, ubicacion: e.target.value }
            })}
            className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="Coordenada Este"
            value={calicata.coordenadas.este}
            onChange={(e) => setData({
              ...data,
              calicata: { ...calicata, coordenadas: { ...calicata.coordenadas, este: e.target.value } }
            })}
            className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="Coordenada Sur"
            value={calicata.coordenadas.sur}
            onChange={(e) => setData({
              ...data,
              calicata: { ...calicata, coordenadas: { ...calicata.coordenadas, sur: e.target.value } }
            })}
            className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <h4 className="font-medium mb-3">Horizontes:</h4>
        <div className="space-y-3">
          {calicata.horizontes.map((horizonte, index) => (
            <div key={index} className="grid grid-cols-8 gap-2 items-center p-3 border rounded">
              <input
                type="text"
                placeholder="C1"
                value={horizonte.nombre}
                onChange={(e) => updateHorizonte(index, 'nombre', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                placeholder="Desde (cm)"
                value={horizonte.profundidadInicio}
                onChange={(e) => updateHorizonte(index, 'profundidadInicio', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                placeholder="Hasta (cm)"
                value={horizonte.profundidadFin}
                onChange={(e) => updateHorizonte(index, 'profundidadFin', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Color Munsell"
                value={horizonte.color}
                onChange={(e) => updateHorizonte(index, 'color', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Textura"
                value={horizonte.textura}
                onChange={(e) => updateHorizonte(index, 'textura', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Estructura"
                value={horizonte.estructura}
                onChange={(e) => updateHorizonte(index, 'estructura', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Consistencia"
                value={horizonte.consistencia}
                onChange={(e) => updateHorizonte(index, 'consistencia', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={() => removeHorizonte(index)}
                className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addHorizonte}
          className="mt-3 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Agregar Horizonte
        </button>
      </div>
    );
  };

  const renderWaterRetentionForm = () => {
    const samples = data.samples || [
      { punto: '', profundidad: '', densidadAparente: '', capacidadCampo: '', puntoMarchitez: '', humedadAprovechable: '', profundidadEstrata: '' }
    ];

    const addRow = () => {
      setData({
        ...data,
        samples: [...samples, { punto: '', profundidad: '', densidadAparente: '', capacidadCampo: '', puntoMarchitez: '', humedadAprovechable: '', profundidadEstrata: '' }]
      });
    };

    const updateRow = (index, field, value) => {
      const newSamples = [...samples];
      newSamples[index][field] = value;
      
      // Auto-calculate available water
      if (['capacidadCampo', 'puntoMarchitez', 'densidadAparente', 'profundidadEstrata'].includes(field)) {
        const row = newSamples[index];
        if (row.capacidadCampo && row.puntoMarchitez && row.densidadAparente && row.profundidadEstrata) {
          const ha = ((parseFloat(row.capacidadCampo) - parseFloat(row.puntoMarchitez)) / 100) * 
                     parseFloat(row.densidadAparente) * parseFloat(row.profundidadEstrata);
          newSamples[index].humedadAprovechable = ha.toFixed(2);
        }
      }
      
      setData({ ...data, samples: newSamples });
    };

    const removeRow = (index) => {
      setData({
        ...data,
        samples: samples.filter((_, i) => i !== index)
      });
    };

    return (
      <div className="mb-4">
        <h4 className="font-medium mb-3">Muestras de retención de humedad:</h4>
        <div className="space-y-3">
          <div className="grid grid-cols-8 gap-2 text-sm font-medium text-gray-700 p-2">
            <div>Punto/Profundidad</div>
            <div>Densidad Aparente (gr/cc)</div>
            <div>C.Campo (0,3 BAR %)</div>
            <div>PMP (15,0 BAR %)</div>
            <div>Humedad Aprovechable (%)</div>
            <div>Profundidad Estrata (cm)</div>
            <div></div>
          </div>
          
          {samples.map((sample, index) => (
            <div key={index} className="grid grid-cols-8 gap-2 items-center p-2 border rounded">
              <input
                type="text"
                placeholder="Calicata 1 / 0-30"
                value={sample.punto}
                onChange={(e) => updateRow(index, 'punto', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                step="0.01"
                placeholder="1.30"
                value={sample.densidadAparente}
                onChange={(e) => updateRow(index, 'densidadAparente', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                step="0.01"
                placeholder="32.45"
                value={sample.capacidadCampo}
                onChange={(e) => updateRow(index, 'capacidadCampo', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                step="0.01"
                placeholder="19.47"
                value={sample.puntoMarchitez}
                onChange={(e) => updateRow(index, 'puntoMarchitez', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                value={sample.humedadAprovechable}
                readOnly
                className="p-2 border rounded text-sm bg-gray-50"
                placeholder="Auto-calculado"
              />
              <input
                type="number"
                placeholder="30"
                value={sample.profundidadEstrata}
                onChange={(e) => updateRow(index, 'profundidadEstrata', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={() => removeRow(index)}
                className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addRow}
          className="mt-3 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Agregar Muestra
        </button>
      </div>
    );
  };

  const renderSpecialCriteriaForm = () => {
    const criteria = data.criteria || [
      { punto: '', inundacion: 'I1 Ninguna', salinidad: '', sodicidad: '', alcalinidad: '', pH: '' }
    ];

    const addRow = () => {
      setData({
        ...data,
        criteria: [...criteria, { punto: '', inundacion: 'I1 Ninguna', salinidad: '', sodicidad: '', alcalinidad: '', pH: '' }]
      });
    };

    const updateRow = (index, field, value) => {
      const newCriteria = [...criteria];
      newCriteria[index][field] = value;
      setData({ ...data, criteria: newCriteria });
    };

    const removeRow = (index) => {
      setData({
        ...data,
        criteria: criteria.filter((_, i) => i !== index)
      });
    };

    return (
      <div className="mb-4">
        <h4 className="font-medium mb-3">Criterios especiales:</h4>
        <div className="space-y-3">
          {criteria.map((criterion, index) => (
            <div key={index} className="grid grid-cols-7 gap-2 items-center p-2 border rounded">
              <input
                type="text"
                placeholder="Calicata 1 / C1 / 0-30"
                value={criterion.punto}
                onChange={(e) => updateRow(index, 'punto', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <select
                value={criterion.inundacion}
                onChange={(e) => updateRow(index, 'inundacion', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              >
                <option value="I1 Ninguna">I1 Ninguna</option>
                <option value="I2 Ocasional">I2 Ocasional</option>
                <option value="I3 Frecuente">I3 Frecuente</option>
              </select>
              <input
                type="text"
                placeholder="Salinidad (dS/m)"
                value={criterion.salinidad}
                onChange={(e) => updateRow(index, 'salinidad', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Sodicidad (RAS)"
                value={criterion.sodicidad}
                onChange={(e) => updateRow(index, 'sodicidad', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Alcalinidad"
                value={criterion.alcalinidad}
                onChange={(e) => updateRow(index, 'alcalinidad', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                step="0.01"
                placeholder="pH"
                value={criterion.pH}
                onChange={(e) => updateRow(index, 'pH', e.target.value)}
                className="p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={() => removeRow(index)}
                className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addRow}
          className="mt-3 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Agregar Criterio
        </button>
      </div>
    );
  };

  const renderForm = () => {
    // Direct override for Table 9 to ensure it always shows the polygon form
    if (parseInt(tableId, 10) === 9) {
      return renderPolygonForm();
    }
    
    switch (formType) {
      case 'coordinates':
        return renderCoordinatesForm();
      case 'polygon':
        return renderPolygonForm();
      case 'soilUnits':
        return renderSoilUnitsForm();
      case 'observationPoints':
        return renderObservationPointsForm();
      case 'calicata':
        return renderCalicataForm();
      case 'waterRetention':
        return renderWaterRetentionForm();
      case 'specialCriteria':
        return renderSpecialCriteriaForm();
      default:
        return renderGenericForm();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg max-w-6xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Tabla {tableId}: {tableTitle}</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {renderForm()}

        <div className="flex justify-end space-x-2 pt-4 border-t">
          <button
            onClick={onClose}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
};

export default TableForm;
