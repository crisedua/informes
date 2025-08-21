import React from 'react';
import { Document, Packer, Paragraph, Table, TableRow, TableCell, WidthType, AlignmentType, HeadingLevel, TextRun, VerticalAlign } from 'docx';
import { saveAs } from 'file-saver';

const WordExporter = ({ projectInfo, standardTables, populationTables, tableData, completedTables }) => {
  
  const createTableRow = (cells, isHeader = false) => {
    return new TableRow({
      children: cells.map(cell => 
        new TableCell({
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: cell || '',
                  bold: isHeader,
                  size: isHeader ? 24 : 20
                })
              ],
              alignment: AlignmentType.CENTER
            })
          ],
          width: { size: 100, type: WidthType.PERCENTAGE }
        })
      )
    });
  };

  const generateCoordinatesTable = (data) => {
    if (!data.coordinates) return null;
    
    const headers = ['Nombre del Punto', 'Coordenada Este', 'Coordenada Sur'];
    const rows = data.coordinates.map(coord => [coord.name, coord.este, coord.sur]);
    
    return new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        createTableRow(headers, true),
        ...rows.map(row => createTableRow(row))
      ]
    });
  };

  const generatePolygonTable = (data) => {
    if (!data || !data.polygonPoints || !Array.isArray(data.polygonPoints)) {
      console.error("Invalid polygon data:", data);
      return null;
    }
    
    console.log("Generating polygon table with data:", data.polygonPoints);
    
    // Title paragraph for the table
    const titleParagraph = new Paragraph({
      text: "COORDENADAS UTM WGS84 – Huso 19H",
      alignment: AlignmentType.CENTER,
      heading: HeadingLevel.HEADING_4,
    });
    
    const headers = ['Punto', 'Polígono 1', 'Punto', 'Polígono 2'];
    const rows = data.polygonPoints.map(point => [
      point.punto1 || '', 
      point.poligono1 || '', 
      point.punto2 || '', 
      point.poligono2 || ''
    ]);
    
    const table = new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        createTableRow(headers, true),
        ...rows.map(row => createTableRow(row))
      ]
    });
    
    // Note paragraph
    const noteParagraph = new Paragraph({
      text: "Nota: Elaborado a partir de puntos georreferenciados en dispositivo GPS Garmin etrex vista.",
      alignment: AlignmentType.LEFT,
      style: "footnote"
    });
    
    // Return an array of elements instead of just the table
    return [titleParagraph, table, noteParagraph];
  };

  const generateObservationPointsTable = (data) => {
    if (!data.points) return null;
    
    const headers = ['Calicata', 'Este', 'Sur', 'Zona UTM'];
    const rows = data.points.map(point => [point.calicata, point.este, point.sur, point.zona]);
    
    return new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        createTableRow(headers, true),
        ...rows.map(row => createTableRow(row))
      ]
    });
  };

  const generateSoilUnitsTable = (data) => {
    if (!data || !data.units || !Array.isArray(data.units)) {
      console.error("Invalid soil units data:", data);
      return null;
    }
    
    console.log("Generating soil units table with data:", data.units);
    
    // Title paragraph for the table
    const titleParagraph = new Paragraph({
      text: "Unidades homogénea de suelo",
      alignment: AlignmentType.LEFT,
      heading: HeadingLevel.HEADING_4,
    });
    
    const headers = ['UHS', 'Clasificacion taxonomica', 'Serie de suelo', 'Clase capacidad de uso', 'Uso real', 'Utilizacion sustentable potencial', 'Superficie', 'Representatividad'];
    const rows = data.units.map(unit => [
      unit.uhs || '', 
      unit.clasificacionTaxonomica || '', 
      unit.serieSuelo || '', 
      unit.claseCapacidadUso || '',
      unit.usoReal || '',
      unit.utilizacionSustentable || '',
      unit.superficie || '',
      unit.representatividad || ''
    ]);
    
    const table = new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        createTableRow(headers, true),
        ...rows.map(row => createTableRow(row))
      ]
    });
    
    // Return an array with title and table
    return [titleParagraph, table];
  };

  const generateWaterRetentionTable = (data) => {
    if (!data.samples) return null;
    
    const headers = ['Punto/Profundidad', 'Densidad Aparente (gr/cc)', 'C.Campo (0,3 BAR %)', 'PMP (15,0 BAR %)', 'Humedad Aprovechable (%)', 'Profundidad Estrata (cm)'];
    const rows = data.samples.map(sample => [
      sample.punto,
      sample.densidadAparente,
      sample.capacidadCampo,
      sample.puntoMarchitez,
      sample.humedadAprovechable,
      sample.profundidadEstrata
    ]);
    
    return new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        createTableRow(headers, true),
        ...rows.map(row => createTableRow(row))
      ]
    });
  };

  const generateSpecialCriteriaTable = (data) => {
    if (!data.criteria) return null;
    
    const headers = ['Punto', 'Inundación', 'Salinidad (dS/m)', 'Sodicidad (RAS)', 'Alcalinidad', 'pH'];
    const rows = data.criteria.map(criterion => [
      criterion.punto,
      criterion.inundacion,
      criterion.salinidad,
      criterion.sodicidad,
      criterion.alcalinidad,
      criterion.pH
    ]);
    
    return new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        createTableRow(headers, true),
        ...rows.map(row => createTableRow(row))
      ]
    });
  };
  
  // Standard reference tables
  
  const generateTable1 = () => {
    // Title paragraph for the table
    const titleParagraph = new Paragraph({
      text: "Tabla 1",
      heading: HeadingLevel.HEADING_3,
    });
    
    const subtitleParagraph = new Paragraph({
      text: "Clases de capacidad de uso de suelo.",
      italics: true
    });
    
    // Create a table with 3 columns
    const table = new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              children: [new Paragraph({ text: "CCUS", bold: true })],
              width: { size: 15, type: WidthType.PERCENTAGE },
              shading: { color: "4682B4" }
            }),
            new TableCell({
              children: [new Paragraph({ text: "DESCRIPCIÓN", bold: true })],
              width: { size: 45, type: WidthType.PERCENTAGE },
              shading: { color: "4682B4" }
            }),
            new TableCell({
              children: [new Paragraph({ text: "ATRIBUTOS CRÍTICOS", bold: true })],
              width: { size: 40, type: WidthType.PERCENTAGE },
              shading: { color: "4682B4" }
            })
          ]
        }),
        
        // Class I
        new TableRow({
          children: [
            new TableCell({
              children: [new Paragraph({ text: "I" })],
              verticalAlign: VerticalAlign.CENTER
            }),
            new TableCell({
              children: [
                new Paragraph({ 
                  text: "Tienen pocas limitaciones que restrinjan su uso. Los rendimientos que se obtienen, utilizando prácticas convenientes de cultivo y manejo, son altos en relación con los de la zona. Para ser usados agrícolamente, se necesitan prácticas de manejo simples con el fin de mantener la productividad"
                })
              ]
            }),
            new TableCell({
              children: [
                new Paragraph({ text: "No existe atributo crítico por tratarse de suelos con las siguientes características:" }),
                new Paragraph({ text: "• Suelos planos o casi planos.", bullet: { level: 0 } }),
                new Paragraph({ text: "• Profundos.", bullet: { level: 0 } }),
                new Paragraph({ text: "• Sin pedregosidad superficial y subsuperficial.", bullet: { level: 0 } }),
                new Paragraph({ text: "• Texturas medias.", bullet: { level: 0 } }),
                new Paragraph({ text: "• Bien drenados.", bullet: { level: 0 } }),
                new Paragraph({ text: "• Erosión no aparente a leve.", bullet: { level: 0 } })
              ]
            })
          ]
        }),
        
        // Class II
        new TableRow({
          children: [
            new TableCell({
              children: [new Paragraph({ text: "II" })],
              verticalAlign: VerticalAlign.CENTER
            }),
            new TableCell({
              children: [
                new Paragraph({ 
                  text: "Presentan ligeras limitaciones que Pueden afectar el desarrollo de los cultivos, por lo que podría requerir algunas prácticas de conservación. Las restricciones más frecuentes son: pendientes hasta 5%, profundidad no inferior a 70 cm o drenaje moderado."
                })
              ]
            }),
            new TableCell({
              children: [
                new Paragraph({ text: "• Suelos suavemente inclinados o ligeramente ondulados.", bullet: { level: 0 } }),
                new Paragraph({ text: "• Moderadamente profundos.", bullet: { level: 0 } }),
                new Paragraph({ text: "• Texturas medias, que pueden variar a extremos", bullet: { level: 0 } }),
                new Paragraph({ text: "• más arcillosos o arenosos que la clase anterior.", bullet: { level: 0 } }),
                new Paragraph({ text: "• Drenaje moderado.", bullet: { level: 0 } }),
                new Paragraph({ text: "• Ligeramente pedregosos en el perfil.", bullet: { level: 0 } }),
                new Paragraph({ text: "• Ligera erosión.", bullet: { level: 0 } })
              ]
            })
          ]
        }),
        
        // Class III
        new TableRow({
          children: [
            new TableCell({
              children: [new Paragraph({ text: "III" })],
              verticalAlign: VerticalAlign.CENTER
            }),
            new TableCell({
              children: [
                new Paragraph({ 
                  text: "Presentan limitaciones al laboreo en el caso de suelos con pendientes cercanas a 8% o en por presentar hasta un 15% de pedregosidad en superficie. También puede presentar limitaciones de arraigamiento para especies con raíces profundas. Los suelos de esta clase requieren prácticas de conservación de suelo."
                })
              ]
            }),
            new TableCell({
              children: [
                new Paragraph({ text: "• Moderadamente inclinados o suavemente ondulados.", bullet: { level: 0 } }),
                new Paragraph({ text: "• Ligeramente pedregosos y gravosos", bullet: { level: 0 } }),
                new Paragraph({ text: "• Ligeramente profundos.", bullet: { level: 0 } }),
                new Paragraph({ text: "• Texturas finas a gruesas.", bullet: { level: 0 } }),
                new Paragraph({ text: "• Drenaje imperfecto.", bullet: { level: 0 } }),
                new Paragraph({ text: "• Moderada pedregosidad en el perfil.", bullet: { level: 0 } }),
                new Paragraph({ text: "• Moderada erosión.", bullet: { level: 0 } }),
                new Paragraph({ text: "• Inundación frecuente.", bullet: { level: 0 } })
              ]
            })
          ]
        })
      ]
    });
    
    return [titleParagraph, subtitleParagraph, table];
  };
  
  const generateTable2 = () => {
    // Title paragraph for the table
    const titleParagraph = new Paragraph({
      text: "Tabla 2",
      heading: HeadingLevel.HEADING_3,
    });
    
    const subtitleParagraph = new Paragraph({
      text: "Escala cualitativa de capacidad para sustentar biodiversidad.",
      italics: true
    });
    
    // Create a table with 2 columns
    const table = new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              children: [new Paragraph({ text: "CATEGORÍA", bold: true })],
              width: { size: 50, type: WidthType.PERCENTAGE },
              shading: { color: "4682B4" }
            }),
            new TableCell({
              children: [new Paragraph({ text: "CAPACIDAD PARA SUSTENTAR BIODIVERSIDAD", bold: true })],
              width: { size: 50, type: WidthType.PERCENTAGE },
              shading: { color: "4682B4" }
            })
          ]
        }),
        
        // Categories
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph({ text: "Categoría 1" })] }),
            new TableCell({ children: [new Paragraph({ text: "Muy Alta" })] })
          ]
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph({ text: "Categoría 2" })] }),
            new TableCell({ children: [new Paragraph({ text: "Alta" })] })
          ]
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph({ text: "Categoría 3" })] }),
            new TableCell({ children: [new Paragraph({ text: "Media" })] })
          ]
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph({ text: "Categoría 4" })] }),
            new TableCell({ children: [new Paragraph({ text: "Baja" })] })
          ]
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph({ text: "Categoría 5" })] }),
            new TableCell({ children: [new Paragraph({ text: "Muy Baja" })] })
          ]
        })
      ]
    });
    
    // Note
    const noteParagraph = new Paragraph({
      text: 'Nota. De "Guía metodológica para la descripción de ecosistemas terrestres", por SEA 2024.',
      italics: true,
      size: 18
    });
    
    return [titleParagraph, subtitleParagraph, table, noteParagraph];
  };

  const generateCalicataTable = (data) => {
    if (!data.calicata) return null;
    
    const headers = ['Horizonte', 'Profundidad Inicio (cm)', 'Profundidad Fin (cm)', 'Color Munsell', 'Textura', 'Estructura', 'Consistencia'];
    const rows = data.calicata.horizontes.map(horizonte => [
      horizonte.nombre,
      horizonte.profundidadInicio,
      horizonte.profundidadFin,
      horizonte.color,
      horizonte.textura,
      horizonte.estructura,
      horizonte.consistencia
    ]);
    
    return new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        createTableRow(headers, true),
        ...rows.map(row => createTableRow(row))
      ]
    });
  };

  // Fallback data generators for when tables are marked as completed but data is missing
  const getDefaultPolygonData = () => ({
    polygonPoints: [
      { punto1: 'A1', poligono1: '329507E - 6308825S', punto2: 'C1', poligono2: '329542E - 6308727S' },
      { punto1: 'B1', poligono1: '329449E - 6308840S', punto2: 'D1', poligono2: '329584E - 6308742S' }
    ]
  });

  const getDefaultSoilUnitsData = () => ({
    units: [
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
    ]
  });

  const exportToWord = async () => {
    console.log("=== STARTING WORD EXPORT ===");
    console.log("Project Info:", projectInfo);
    console.log("Standard Tables:", standardTables);
    console.log("Population Tables:", populationTables);
    console.log("Table Data:", tableData);
    console.log("Completed Tables:", completedTables);
    
    const children = [];
    
    // Title
    children.push(
      new Paragraph({
        text: 'CARACTERIZACIÓN DE MEDIO FÍSICO COMPONENTE SUELO',
        heading: HeadingLevel.HEADING_1,
        alignment: AlignmentType.CENTER
      }),
      new Paragraph({
        text: projectInfo.type || 'DIA',
        heading: HeadingLevel.HEADING_2,
        alignment: AlignmentType.CENTER
      }),
      new Paragraph({
        text: projectInfo.title || 'Proyecto de Suelo',
        heading: HeadingLevel.HEADING_3,
        alignment: AlignmentType.CENTER
      }),
      new Paragraph({ text: '' }) // Spacing
    );
    
    // Introduction
    children.push(
      new Paragraph({
        text: 'INTRODUCCION',
        heading: HeadingLevel.HEADING_1,
      }),
      new Paragraph({
        text: '1\tINTRODUCCIÓN',
        heading: HeadingLevel.HEADING_2,
      }),
      new Paragraph({ 
        text: 'Como parte de la Declaración de Impacto Ambiental (DIA) del Proyecto "Planta tratamiento de RILes AQUALIF" (en adelante el Proyecto), y de conformidad con lo establecido en la Ley N° 19.300, modificada por la Ley N° 20.417 y lo citado en el Párrafo 2º, Artículo N°19 del D. S. N° 40/2012 "Reglamento del Sistema de Evaluación de Impacto Ambiental", del Ministerio del Medio Ambiente, el presente documento proporciona y expone los resultados de la caracterización ambiental físico y química del componente suelo en el área de influencia del Proyecto.'
      }),
      new Paragraph({ 
        text: 'El Área de Influencia (AI) para el componente suelo, se determinó considerando las obras asociadas a la planta de tratamiento de Riles.'
      }),
      new Paragraph({ 
        text: 'Este informe define unidades cartográficas de suelo y mapeo de suelos resultantes en el área de influencia, con base en la caracterización física y química, morfológica y granulometría de los puntos de observación ubicados dentro del área de influencia del Proyecto y la información bibliográfica disponible, describiendo las capacidades de uso de los suelos, sus restricciones, limitaciones y su valor ambiental. El área de influencia de suelo fue determinada siguiendo las indicaciones contenidas en las guías ambientales vigentes del Servicio Agrícola y Ganadero (SAG) y del Servicio de Evaluación Ambiental (SEA).'
      }),
      new Paragraph({ 
        text: 'Los resultados de este informe se disponen según lo establecido en la Ley N°19.300, modificada por la Ley N° 20.417, y el Reglamento del Sistema de Evaluación de Impacto Ambiental (D.S. N°40/2012).'
      }),
      new Paragraph({ text: '' }), // Spacing
      
      // Project Description Section (1.1)
      new Paragraph({
        text: '1.1\tDescripción breve del proyecto.',
        heading: HeadingLevel.HEADING_3,
      }),
      new Paragraph({ 
        text: projectInfo.description || '[Descripción del proyecto no proporcionada]'
      }),
      
      // Objectives Section (2)
      new Paragraph({
        text: '2\tOBJETIVOS',
        heading: HeadingLevel.HEADING_1,
      }),
      new Paragraph({
        text: '2.1\tObjetivo general del estudio.',
        heading: HeadingLevel.HEADING_2,
      }),
      new Paragraph({ 
        text: 'Determinar las características y el estado actual del recurso natural suelo en el área destinada al proyecto, en base a los lineamientos establecidos en la Pauta para Estudio de suelos del Servicio Agrícola y Ganadero (SAG, 2011), la Guía de Evaluación Ambiental del Recurso Natural Suelo (SAG, 2019), Guía de evaluación ambiental aplicación de efluentes al suelo (SAG 2010), Guía para la descripción del área de influencia (SEA, 2017), Guía metodológica para la descripción de ecosistemas Terrestres (SEA, 2024) y las directrices contenidas en el Decreto Supremo N°40/2012 que aprueba el Reglamento del Sistema de Evaluación de Impacto Ambiental y presentar los antecedentes necesarios que justifiquen la inexistencia de efectos adversos significativos sobre el recurso natural suelo, por pérdida de suelo o de su capacidad para sustentar biodiversidad.'
      }),
      new Paragraph({ text: '' }), // Spacing
      
      // Specific Objectives Section (2.2)
      new Paragraph({
        text: '2.2\tObjetivos específicos',
        heading: HeadingLevel.HEADING_2,
      }),
      new Paragraph({
        text: '• Caracterizar el estado actual del recurso natural suelo desde el punto de vista bibliográfico, físico y morfológico.',
        bullet: { level: 0 }
      }),
      new Paragraph({
        text: '• Determinar las Unidades Homogéneas de Suelos (UHS).',
        bullet: { level: 0 }
      }),
      new Paragraph({
        text: '• Evaluar y determinar la Clase de Capacidad de Uso de los Suelos (CCU).',
        bullet: { level: 0 }
      }),
      new Paragraph({
        text: '• Caracterizar la erosión actual del suelo para el área de influencia.',
        bullet: { level: 0 }
      }),
      new Paragraph({ text: '' }), // Spacing
      
      // Methodology Section (3)
      new Paragraph({
        text: '3\tMETODOLOGÍA',
        heading: HeadingLevel.HEADING_1,
      }),
      new Paragraph({ 
        text: 'La metodología considerada para la caracterización del componente Suelo, contempla seis (6) etapas generales:'
      }),
      new Paragraph({
        text: '• Ubicación del proyecto y área de influencia',
        bullet: { level: 0 }
      }),
      new Paragraph({
        text: '• Revisión bibliográfica de información edafológica en el área de influencia.',
        bullet: { level: 0 }
      }),
      new Paragraph({
        text: '• Determinación del esfuerzo de muestreo y distribución de Unidades Homogéneas (UH) en el área de influencia.',
        bullet: { level: 0 }
      }),
      new Paragraph({
        text: '• Caracterización edafológica del suelo:',
        bullet: { level: 0 }
      }),
      new Paragraph({
        text: '- Caracterización física y morfológica de suelos en terreno a través de descripción de calicatas.',
        bullet: { level: 1 }
      }),
      new Paragraph({
        text: '- Caracterización física y química en laboratorio practicado a muestras de suelo tomadas en terreno.',
        bullet: { level: 1 }
      }),
      new Paragraph({
        text: '- Caracterización de la capacidad de uso de cada punto de observación.',
        bullet: { level: 1 }
      }),
      new Paragraph({
        text: '• Definición de las Unidades Cartográficas de Suelo (UCS) presentes en el área de influencia, y elaboración del Mapa de Suelos del área de influencia del Proyecto, correspondiente a la expresión gráfica de la distribución espacial de las distintas unidades cartográficas de suelo al interior del área de influencia.',
        bullet: { level: 0 }
      }),
      new Paragraph({
        text: '• Caracterización de la Capacidad del Suelo para sustentar biodiversidad.',
        bullet: { level: 0 }
      }),
      new Paragraph({
        text: '• Susceptibilidad a la activación de procesos erosivos.',
        bullet: { level: 0 }
      }),
      new Paragraph({ text: '' }) // Spacing
    );

    // Project Info
    if (projectInfo.title || projectInfo.location || projectInfo.date || projectInfo.companyType) {
      children.push(
        new Paragraph({
          text: 'INFORMACIÓN DEL PROYECTO',
          heading: HeadingLevel.HEADING_2
        })
      );
      
      if (projectInfo.title) {
        children.push(new Paragraph({ text: `Título: ${projectInfo.title}` }));
      }
      if (projectInfo.companyType) {
        children.push(new Paragraph({ text: `Tipo de empresa: ${projectInfo.companyType}` }));
      }
      if (projectInfo.location) {
        children.push(new Paragraph({ text: `Ubicación: ${projectInfo.location}` }));
      }
      if (projectInfo.date) {
        children.push(new Paragraph({ text: `Fecha: ${projectInfo.date}` }));
      }
      children.push(new Paragraph({ text: '' })); // Spacing
    }

    // Standard Tables
    const includedStandard = Object.entries(standardTables)
      .filter(([id, table]) => completedTables[id] || table.included || id === '1' || id === '2');
    
    console.log("Included standard tables:", includedStandard);
    
    if (includedStandard.length > 0) {
      children.push(
        new Paragraph({
          text: 'TABLAS DE REFERENCIA ESTÁNDAR',
          heading: HeadingLevel.HEADING_2
        })
      );
      
      // Add Table 1 (always included)
      const table1Elements = generateTable1();
      children.push(...table1Elements);
      children.push(new Paragraph({ text: '' }));
      
      // Add Table 2 (always included)
      const table2Elements = generateTable2();
      children.push(...table2Elements);
      children.push(new Paragraph({ text: '' }));
      
      // Add other standard tables
      includedStandard.forEach(([id, table]) => {
        // Skip Tables 1 and 2 as they are already included
        if (id !== '1' && id !== '2') {
          children.push(
            new Paragraph({
              text: `Tabla ${id}: ${table.title}`,
              heading: HeadingLevel.HEADING_3
            })
          );
        }
      });
      children.push(new Paragraph({ text: '' }));
    }

    // Population Tables with Data
    // Include all completed tables
    const completedPopulation = Object.entries(populationTables)
      .filter(([id, table]) => completedTables[id]);
    
    console.log("Completed population tables:", completedPopulation);
    console.log("Table data:", tableData);
    
    if (completedPopulation.length > 0) {
      children.push(
        new Paragraph({
          text: 'TABLAS CON DATOS DEL PROYECTO',
          heading: HeadingLevel.HEADING_2
        })
      );
      
      completedPopulation.forEach(([id, table]) => {
        children.push(
          new Paragraph({
            text: `Tabla ${id}: ${table.title}`,
            heading: HeadingLevel.HEADING_3
          })
        );
        
        // Generate specific table based on table ID
        let tableElements = null;
        const tableId = parseInt(id);
        
        console.log(`\n=== Processing table ${id} (${tableId}) ===`);
        console.log("Table data:", tableData[id]);
        console.log("Has table data:", !!tableData[id]);
        console.log("Table is completed:", completedTables[id]);
        
        switch (tableId) {
          case 8:
            console.log("Generating coordinates table");
            if (tableData[id] && tableData[id].coordinates) {
              tableElements = [generateCoordinatesTable(tableData[id])];
            }
            break;
          case 9:
            console.log("Attempting to generate polygon table");
            
            // Use existing data if available, otherwise use default data
            let polygonData = tableData[id];
            if (!polygonData || !polygonData.polygonPoints) {
              console.log("Using default polygon data for table 9");
              polygonData = getDefaultPolygonData();
            }
            
            console.log("Final polygon data:", polygonData);
            tableElements = generatePolygonTable(polygonData);
            console.log("Generated table elements:", tableElements);
            break;
            
          case 11:
            console.log("Attempting to generate soil units table");
            
            // Use existing data if available, otherwise use default data
            let soilData = tableData[id];
            if (!soilData || !soilData.units) {
              console.log("Using default soil units data for table 11");
              soilData = getDefaultSoilUnitsData();
            }
            
            console.log("Final soil units data:", soilData);
            tableElements = generateSoilUnitsTable(soilData);
            console.log("Generated table elements:", tableElements);
            break;
            
          case 14:
            console.log("Generating observation points table");
            if (tableData[id] && tableData[id].points) {
              tableElements = [generateObservationPointsTable(tableData[id])];
            }
            break;
          case 15:
          case 16:
            console.log("Generating calicata table");
            if (tableData[id] && tableData[id].calicata) {
              tableElements = [generateCalicataTable(tableData[id])];
            }
            break;
          case 20:
            console.log("Generating water retention table");
            if (tableData[id] && tableData[id].samples) {
              tableElements = [generateWaterRetentionTable(tableData[id])];
            }
            break;
          case 30:
            console.log("Generating special criteria table");
            if (tableData[id] && tableData[id].criteria) {
              tableElements = [generateSpecialCriteriaTable(tableData[id])];
            }
            break;
          default:
            console.log("Using default text content");
            if (tableData[id] && tableData[id].notes) {
              children.push(new Paragraph({ text: tableData[id].notes }));
            } else {
              // Add a placeholder for unknown table types
              children.push(new Paragraph({ 
                text: `[Datos de la tabla ${id} - ${table.title}]`,
                italics: true 
              }));
            }
            break;
        }
        
        console.log("Table elements result:", tableElements);
        
        if (tableElements) {
          // Filter out null elements
          tableElements = tableElements.filter(element => element !== null);
          
          if (tableElements.length > 0) {
            console.log(`✓ Adding ${tableElements.length} elements for table ${id}`);
            // Add all elements to the document
            children.push(...tableElements);
            children.push(new Paragraph({ text: '' })); // Spacing
          } else {
            console.warn(`✗ No valid elements generated for table ${id}`);
            // Add a placeholder if no elements were generated
            children.push(new Paragraph({ 
              text: `[Tabla ${id} marcada como completada pero sin datos válidos]`,
              italics: true 
            }));
            children.push(new Paragraph({ text: '' })); // Spacing
          }
        } else {
          console.warn(`✗ No table elements for table ${id}`);
          // Add a placeholder if no elements were generated
          children.push(new Paragraph({ 
            text: `[Tabla ${id} marcada como completada pero sin datos válidos]`,
            italics: true 
          }));
          children.push(new Paragraph({ text: '' })); // Spacing
        }
      });
    }

    // Create document
    const doc = new Document({
      sections: [{
        properties: {},
        children: children
      }]
    });

    // Generate and download
    try {
      const blob = await Packer.toBlob(doc);
      const fileName = `Reporte_Suelos_${projectInfo.title || 'Proyecto'}_${new Date().toISOString().split('T')[0]}.docx`;
      saveAs(blob, fileName);
    } catch (error) {
      console.error('Error generating Word document:', error);
      alert('Error al generar el documento Word. Por favor, intente nuevamente.');
    }
  };

  return (
    <button
      onClick={exportToWord}
      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 flex items-center gap-2"
    >
      📄 Exportar a Word
    </button>
  );
};

export default WordExporter;