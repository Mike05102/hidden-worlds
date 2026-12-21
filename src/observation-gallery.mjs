export const observationPhotos={
 'leaf-printing':['紙から浮かぶ葉の形','Leaf veins emerging on paper','葉の拓本を取る手元と、紙に浮かぶ葉脈','A hand making a leaf rubbing beside the veins appearing on paper'],
 'kokedama':['窓辺の苔玉','A moss ball by the window','窓辺の器に置かれた苔玉','A kokedama in a ceramic dish by a window'],
 'pressed-flower':['摘んだ花を、部屋に残す','Keep a flower in the room','壁辺に立てかけた押し花の額','Framed pressed flowers leaning against a wall'],
 'botanical-drawing':['葉を置いて、絵と比べる','Compare the leaf with the painting','シダの葉の絵と、隣に置いた葉','A botanical painting next to a real fern frond'],
 'miniature-landscape':['石の後ろに続く、小さな道','A path disappearing behind the rock','苔と石の間を通る細い箱庭の小道','A miniature path winding between rocks and greenery'],
 'origami-tessellation':['折り目を照らす','Light across a folded surface','横から光が当たる折り紙の繰り返し模様','Side light across the folds of an origami tessellation'],
 'nalbinding':['針と糸の距離','A needle, a loop and a strand','丸い針と短い毛糸の編み地','A blunt needle beside short wool yarn and a sample'],
 'dorset-button':['手のひらより小さい車輪','A tiny wheel made of thread','色の異なる三つの車輪模様のボタン','Three thread buttons with different cartwheel patterns'],
 'paper-clay-miniatures':['切手ほどの洋梨','Pears smaller than a postage stamp','色付きと無着色の紙粘土の洋梨','Painted and unpainted miniature pears'],
 'wire-sculpture':['針金と、影の二つの輪郭','Two outlines: wire and shadow','壁に影を落とす立体の針金作品','A three-dimensional wire sculpture casting a shadow'],
 'intaglio-drypoint':['刷りの線、版の線','The printed line and the plate','線の細い版画と手前の版','A finely lined print beside its plate'],
 'stereoscopy':['古い写真と立体ビューア','Old photographs and a stereoscope','木製の立体視装置と二枚一組の写真','A wooden stereoscope beside paired photographs'],
 'dip-pen-lettering':['幅のある先と細い線','A broad nib and a fine line','つけペンの先とインクの筆跡','A dip-pen nib and varied ink strokes'],
 'pinhole-camera':['箱の中へ取り込む景色','A scene brought into a box','工作用のピンホールカメラと写真','A handmade pinhole camera and a print'],
 'tangram-design':['一片で変わる輪郭','One piece changes the silhouette','鳥の形に並べかけた木製タングラム','Wooden tangram pieces arranged into a bird'],
 'motorcycle-gymkhana':['コーンが並ぶ練習会','A practice event and its cones','閉鎖コースで開かれたバイク走行会の作例','An editorial view of a motorcycle event in a closed venue'],
 'rc-crawling':['岩肌に触れるタイヤ','Where tyres grip the rock','ごつごつした岩肌に乗る小さなRC車','An RC crawler on a textured rock face']
};
export const extraPhotoTitle=(lang,slug)=>observationPhotos[slug]?.[lang==='ja'?0:1];
export const extraPhotoAlt=(lang,slug)=>observationPhotos[slug]?.[lang==='ja'?2:3];
