var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 0.600000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_BatasAdministrasiKelurahan_1 = new ol.format.GeoJSON();
var features_BatasAdministrasiKelurahan_1 = format_BatasAdministrasiKelurahan_1.readFeatures(json_BatasAdministrasiKelurahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasAdministrasiKelurahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdministrasiKelurahan_1.addFeatures(features_BatasAdministrasiKelurahan_1);
var lyr_BatasAdministrasiKelurahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdministrasiKelurahan_1, 
                style: style_BatasAdministrasiKelurahan_1,
                popuplayertitle: 'Batas Administrasi Kelurahan',
                interactive: false,
                title: '<img src="styles/legend/BatasAdministrasiKelurahan_1.png" /> Batas Administrasi Kelurahan'
            });
var format_LokasiArenaOlahraga_2 = new ol.format.GeoJSON();
var features_LokasiArenaOlahraga_2 = format_LokasiArenaOlahraga_2.readFeatures(json_LokasiArenaOlahraga_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LokasiArenaOlahraga_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LokasiArenaOlahraga_2.addFeatures(features_LokasiArenaOlahraga_2);
var lyr_LokasiArenaOlahraga_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LokasiArenaOlahraga_2, 
                style: style_LokasiArenaOlahraga_2,
                popuplayertitle: 'Lokasi Arena Olahraga',
                interactive: true,
                title: '<img src="styles/legend/LokasiArenaOlahraga_2.png" /> Lokasi Arena Olahraga'
            });
var format_LokasiRumahSakit_3 = new ol.format.GeoJSON();
var features_LokasiRumahSakit_3 = format_LokasiRumahSakit_3.readFeatures(json_LokasiRumahSakit_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LokasiRumahSakit_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LokasiRumahSakit_3.addFeatures(features_LokasiRumahSakit_3);
var lyr_LokasiRumahSakit_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LokasiRumahSakit_3, 
                style: style_LokasiRumahSakit_3,
                popuplayertitle: 'Lokasi Rumah Sakit',
                interactive: true,
                title: '<img src="styles/legend/LokasiRumahSakit_3.png" /> Lokasi Rumah Sakit'
            });

lyr_OSMStandard_0.setVisible(true);lyr_BatasAdministrasiKelurahan_1.setVisible(true);lyr_LokasiArenaOlahraga_2.setVisible(true);lyr_LokasiRumahSakit_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_BatasAdministrasiKelurahan_1,lyr_LokasiArenaOlahraga_2,lyr_LokasiRumahSakit_3];
lyr_BatasAdministrasiKelurahan_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_LokasiArenaOlahraga_2.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_LokasiRumahSakit_3.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'LCODE': 'LCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'TIPRST': 'TIPRST', 'JPLYRS': 'JPLYRS', 'ALAMAT': 'ALAMAT', });
lyr_BatasAdministrasiKelurahan_1.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_LokasiArenaOlahraga_2.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_LokasiRumahSakit_3.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'LCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'TIPRST': 'TextEdit', 'JPLYRS': 'TextEdit', 'ALAMAT': 'TextEdit', });
lyr_BatasAdministrasiKelurahan_1.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_LokasiArenaOlahraga_2.set('fieldLabels', {'NAMOBJ': 'inline label - always visible', 'FCODE': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SRS_ID': 'inline label - always visible', 'LCODE': 'inline label - always visible', 'METADATA': 'inline label - always visible', 'SHAPE_Leng': 'inline label - always visible', 'SHAPE_Area': 'inline label - always visible', });
lyr_LokasiRumahSakit_3.set('fieldLabels', {'NAMOBJ': 'inline label - always visible', 'FCODE': 'inline label - always visible', 'LCODE': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'METADATA': 'inline label - always visible', 'SRS_ID': 'inline label - always visible', 'TIPRST': 'inline label - always visible', 'JPLYRS': 'inline label - always visible', 'ALAMAT': 'inline label - always visible', });
lyr_LokasiRumahSakit_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});