var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var lyr_srs66_tmp_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'srs66_tmp<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/srs66_tmp_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-10141017.833918, 3536991.767862, -10140653.458410, 3537461.501618]
        })
    });
var format_250806west_2 = new ol.format.GeoJSON();
var features_250806west_2 = format_250806west_2.readFeatures(json_250806west_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_250806west_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_250806west_2.addFeatures(features_250806west_2);
var lyr_250806west_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_250806west_2, 
                style: style_250806west_2,
                popuplayertitle: '250806west',
                interactive: true,
                title: '<img src="styles/legend/250806west_2.png" /> 250806west'
            });
var format_250806east_3 = new ol.format.GeoJSON();
var features_250806east_3 = format_250806east_3.readFeatures(json_250806east_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_250806east_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_250806east_3.addFeatures(features_250806east_3);
var lyr_250806east_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_250806east_3, 
                style: style_250806east_3,
                popuplayertitle: '250806east',
                interactive: true,
                title: '<img src="styles/legend/250806east_3.png" /> 250806east'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_srs66_tmp_1.setVisible(true);lyr_250806west_2.setVisible(true);lyr_250806east_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_srs66_tmp_1,lyr_250806west_2,lyr_250806east_3];
lyr_250806west_2.set('fieldAliases', {'id': 'id', 'area': 'area', 'Link': 'Link', });
lyr_250806east_3.set('fieldAliases', {'id': 'id', 'area': 'area', 'Link': 'Link', });
lyr_250806west_2.set('fieldImages', {'id': '', 'area': '', 'Link': '', });
lyr_250806east_3.set('fieldImages', {'id': '', 'area': '', 'Link': '', });
lyr_250806west_2.set('fieldLabels', {'id': 'no label', 'area': 'no label', 'Link': 'no label', });
lyr_250806east_3.set('fieldLabels', {'id': 'no label', 'area': 'no label', 'Link': 'no label', });
lyr_250806east_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});