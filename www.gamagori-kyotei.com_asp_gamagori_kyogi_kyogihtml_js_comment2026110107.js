//選手コメント前日取得(引数 登番
function funcBeforeComment( argTouban )
{
	var strComment = '';
	var strTouban = argTouban;
	if( strTouban === '3303'){
			strComment = '伸びは一緒くらいになったけど、そうなると出足が怪しくなる。';
	}else if( strTouban === '3463'){
			strComment = 'エンジンはそこそこ。いい時の仕上がりになっている。';
	}else if( strTouban === '3550'){
			strComment = '足は普通。';
	}else if( strTouban === '3696'){
			strComment = '伸びはもう少し欲しいけどターン回りが良くてレースしやすい。';
	}else if( strTouban === '3747'){
			strComment = '伸びはずっと良かった。出足の瞬発力は欲しいけど普通はある。';
	}else if( strTouban === '3854'){
			strComment = '試運転は悪くないし下がることはないけど、一瞬の足が弱い。';
	}else if( strTouban === '3905'){
			strComment = '転覆後も変わっていない。出足が普通で伸びは少し劣勢。';
	}else if( strTouban === '3957'){
			strComment = 'キャブレターを換えて後半は行き足が良くなっていた。';
	}else if( strTouban === '3960'){
			strComment = '２日目が一番良かった。合えば出足がいいので合わせたい。';
	}else if( strTouban === '4094'){
			strComment = '最初は下がっていたけど、直線がマシになっている。';
	}else if( strTouban === '4106'){
			strComment = '行き足に関しては、いい人とも変わらないくらい。';
	}else if( strTouban === '4148'){
			strComment = '出足が良くて直線は普通くらい。十分にレースには行ける。';
	}else if( strTouban === '4228'){
			strComment = '変わらず少しずついいし、バランスが取れて中堅上位。';
	}else if( strTouban === '4271'){
			strComment = '足は悪くないけど、ハネる感じがあるし、合っていない。';
	}else if( strTouban === '4302'){
			strComment = '試運転の足はいいけど、レースへ行くとパンチが出ない。';
	}else if( strTouban === '4327'){
			strComment = '足は普通か少し弱いかもしれない。';
	}else if( strTouban === '4336'){
			strComment = 'どっちの足も普通になってくれればいいけど…。';
	}else if( strTouban === '4411'){
			strComment = '足は普通くらい。乗り心地も悪くないと思う。';
	}else if( strTouban === '4417'){
			strComment = '３日目からタイムが出るようになったし、足は悪くない。';
	}else if( strTouban === '4422'){
			strComment = '伸びを求めるとレース足が悪くなる。調整を戻したい。';
	}else if( strTouban === '4424'){
			strComment = '足はバランスが取れて普通。スタートが難しくて分かってない。';
	}else if( strTouban === '4430'){
			strComment = '３日目のセッティングに戻して出足なんかはいいと思う。';
	}else if( strTouban === '4504'){
			strComment = '直線は普通だけど、合った時は出足が良くて中の上くらい。';
	}else if( strTouban === '4518'){
			strComment = '試運転は西野さんの足がヤバかった。自分のもいいと思うけど。';
	}else if( strTouban === '4538'){
			strComment = '０は良くなかった。準優は３度で行く。伸びはいいと思う。';
	}else if( strTouban === '4656'){
			strComment = '乗り心地が良くて出足がしっかりしていた。好みの感じに。';
	}else if( strTouban === '4677'){
			strComment = '木村選手にはスリットから出てこられた。回り足は来ている。';
	}else if( strTouban === '4700'){
			strComment = '整備とペラ調整で足はかなり上積みがあった。回り足がいい。';
	}else if( strTouban === '4743'){
			strComment = '足はいいと思う。スリット付近が強くてターンも最低限はある。';
	}else if( strTouban === '4757'){
			strComment = '３日目に整備して上向きも道中で追い着かれている。';
	}else if( strTouban === '4813'){
			strComment = '直線は大したことがないけど、ターン回りは悪くない。';
	}else if( strTouban === '4857'){
			strComment = '出足型からバランスが取れたし、乗り心地も良くなっている。';
	}else if( strTouban === '5084'){
			strComment = '行き足が弱くてスリット付近は行かれる。整備を続ける。';
	}else if( strTouban === '5289'){
			strComment = '出足は悪くないけど、行き足や直線でいい人にやられる。';
	}else if( strTouban === '5294'){
			strComment = '足は悪くない。ターン回りも上向き。';
	}else if( strTouban === '5321'){
			strComment = '前半の感じは今節で一番良かった。出足や乗り心地がいい。';
	}else if( strTouban === '5338'){
			strComment = '足は少しずつ上向き。バランスも取れている。';
	}else if( strTouban === '5371'){
			strComment = 'グリップ感が良くなっている。';
	}else if( strTouban === '5382'){
			strComment = '直線が良かったし、ターン回りも悪くない。これを維持したい。';
	}else if( strTouban === '5421'){
			strComment = '最初は下がっていたけど、中くらいにはなった。';
	}else if( strTouban === '5449'){
			strComment = 'ターン回りが良くて乗りやすさもある。';
	}else{
	//例外
		strComment = '';
	}
	return strComment;
}
//選手コメント取得 引数 登番(当日コメント)
function funcToDayComment( argTouban )
{
	var strComment = '';
	var strTouban = argTouban;
	if( strTouban === '3303'){
		strComment = '普通はあると思うけど、一長一短な感じ。';
	}else if( strTouban === '3463'){
		strComment = 'エンジンは普通だと思うけど、乗りづらさはない。';
	}else if( strTouban === '3550'){
		strComment = '優勝を狙える足かどうかは分からない。';
	}else if( strTouban === '3696'){
		strComment = 'ペラをやって後半のターン回りは良かった。';
	}else if( strTouban === '3747'){
		strComment = '伸び型だけど、ペラをやってターン回りも上向き。';
	}else if( strTouban === '3854'){
		strComment = '乙津康志さんの方が大分良かったし、自分の足はしれている。';
	}else if( strTouban === '3905'){
		strComment = '出足は普通だと思うけど、転覆で押しが落ちている気がする。';
	}else if( strTouban === '3957'){
		strComment = 'ターン回りは悪くないけど、いい人とは行き足が違う。';
	}else if( strTouban === '3960'){
		strComment = 'スタートに集中して行けた。行き足中心に高水準の仕上がり。';
	}else if( strTouban === '4094'){
		strComment = 'ターン回りを含めて良くなっているけど、起こしが不安。';
	}else if( strTouban === '4106'){
		strComment = '行き足から伸びは悪くないけど、回り足がいまいち。';
	}else if( strTouban === '4148'){
		strComment = '３日目にキャブレターを換えて正解。出足がしっかりしている。';
	}else if( strTouban === '4228'){
		strComment = '足は変わっていない。バランスが取れて中の上。';
	}else if( strTouban === '4271'){
		strComment = '乗り心地が良くなったし、エンジンはいい。';
	}else if( strTouban === '4302'){
		strComment = '試運転の良さがレースでも出た。スリット付近がいい。';
	}else if( strTouban === '4327'){
		strComment = '足は普通か少しずつ弱いかも。';
	}else if( strTouban === '4336'){
		strComment = '５日間では一番良かったけどタイムが出ていないので何とも…。';
	}else if( strTouban === '4411'){
		strComment = '整備を繰り返して、やっといい状態で行けた。';
	}else if( strTouban === '4417'){
		strComment = '道中がフワフワしてターンがしっくり来ていなかった。';
	}else if( strTouban === '4422'){
		strComment = '足は出足、伸びともに普通。';
	}else if( strTouban === '4424'){
		strComment = '出足がしっかりしているし、バランスも取れている。';
	}else if( strTouban === '4430'){
		strComment = '伸びを求めた調整にしたら出足に影響が出ていた。';
	}else if( strTouban === '4504'){
		strComment = '乗り心地はいいと思うけど、伸びは普通。スタートが難しい。';
	}else if( strTouban === '4518'){
		strComment = '準優は重くて合ってなかったけど合えば出足中心にいいと思う。';
	}else if( strTouban === '4538'){
		strComment = '前半はチルト０５で調整が合っていた。';
	}else if( strTouban === '4656'){
		strComment = '伸びて行くエンジンではなさそう。';
	}else if( strTouban === '4677'){
		strComment = 'ターン回り系。伸びに関しては普通。';
	}else if( strTouban === '4700'){
		strComment = '準優に入ったらびっくりするくらい足が弱かった。';
	}else if( strTouban === '4743'){
		strComment = '伸び中心にいいし、ターン回りも最低限の体感はある。';
	}else if( strTouban === '4757'){
		strComment = 'エンジンは少しずつ良くなっているけど…。';
	}else if( strTouban === '4813'){
		strComment = '直線に寄せるとターン回りがなくなってしまう。';
	}else if( strTouban === '4857'){
		strComment = '伸びはいい人にやられるけど、出足型で仕上がりは悪くない。';
	}else if( strTouban === '5084'){
		strComment = '下がることはないし、足は悪くないと思うけど…。';
	}else if( strTouban === '5289'){
		strComment = 'ずっと足は悪くないけど、リズムが良くない。';
	}else if( strTouban === '5294'){
		strComment = '菊地さんにアドバイスをもらって足は良くなっていると思う。';
	}else if( strTouban === '5319'){
		strComment = '足併せでは一色選手に半分くらいやられた。';
	}else if( strTouban === '5321'){
		strComment = 'いいとは思うけど、５日目は回転が合ってなかった。';
	}else if( strTouban === '5338'){
		strComment = 'ターン後の押しがちょっと弱め。';
	}else if( strTouban === '5371'){
		strComment = '足は変わっていないと思うけど、起こしが付いてこなかった。';
	}else if( strTouban === '5382'){
		strComment = '雰囲気はいいと思うし、エンジンは悪くない。';
	}else if( strTouban === '5421'){
		strComment = '新ペラになって全然乗れなかった。';
	}else if( strTouban === '5449'){
		strComment = 'ペラを叩いて乗り心地は落ちたけど、足は上向き。';
	}else{
	//例外
		strComment = '';
	}
	return strComment;
}
//選手コメント当日New取得(引数 登番,順番1～4,レース番号(1走目に2走目は表示しないため、0は全表示),コメント表示=1.タイプを表示=2,レース番号を表示=3)
function funcToDayNewComment( argTouban , argOrder , argRacenum , argType )
{
	var strComment = '';
	var strTouban = argTouban;
	var strOrder = argOrder;
	var intRaceNum = argRacenum;
	var strType = argType;
	if( strTouban === '3303'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3303'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3303'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3303'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3463'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3463'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3463'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3463'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3550'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3550'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3550'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3550'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3696'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3696'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3696'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3696'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3747'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3747'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3747'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3747'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3854'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3854'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3854'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3854'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3905'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3905'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3905'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3905'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3957'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3957'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3957'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3957'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3960'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3960'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3960'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3960'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4094'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4094'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4094'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4094'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4106'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4106'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4106'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4106'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4148'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4148'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4148'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4148'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4228'){
		if( strOrder === '1'){
			if( intRaceNum >= 6){
				if( strType === '1' ){
					strComment = '抜けて良い所ないがレース出来る感じでバランス取れ中の上';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '6';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4228'){
		if( strOrder === '1'){
			if( intRaceNum >= 6){
				if( strType === '1' ){
					strComment = '抜けて良い所ないがレース出来る感じでバランス取れ中の上';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '6';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4228'){
		if( strOrder === '1'){
			if( intRaceNum >= 6){
				if( strType === '1' ){
					strComment = '抜けて良い所ないがレース出来る感じでバランス取れ中の上';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '6';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4228'){
		if( strOrder === '1'){
			if( intRaceNum >= 6){
				if( strType === '1' ){
					strComment = '抜けて良い所ないがレース出来る感じでバランス取れ中の上';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '6';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4271'){
		if( strOrder === '1'){
			if( intRaceNum >= 1){
				if( strType === '1' ){
					strComment = 'ギヤ調整で回転上がりペラで止めた。Ｓ届くようになった。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '1';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4271'){
		if( strOrder === '1'){
			if( intRaceNum >= 1){
				if( strType === '1' ){
					strComment = 'ギヤ調整で回転上がりペラで止めた。Ｓ届くようになった。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '1';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4271'){
		if( strOrder === '1'){
			if( intRaceNum >= 1){
				if( strType === '1' ){
					strComment = 'ギヤ調整で回転上がりペラで止めた。Ｓ届くようになった。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '1';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4271'){
		if( strOrder === '1'){
			if( intRaceNum >= 1){
				if( strType === '1' ){
					strComment = 'ギヤ調整で回転上がりペラで止めた。Ｓ届くようになった。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '1';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4302'){
		if( strOrder === '1'){
			if( intRaceNum >= 12){
				if( strType === '1' ){
					strComment = 'バランス取れて上位グループ。特訓ではＳが届かなかった。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '12';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4302'){
		if( strOrder === '1'){
			if( intRaceNum >= 12){
				if( strType === '1' ){
					strComment = 'バランス取れて上位グループ。特訓ではＳが届かなかった。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '12';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4302'){
		if( strOrder === '1'){
			if( intRaceNum >= 12){
				if( strType === '1' ){
					strComment = 'バランス取れて上位グループ。特訓ではＳが届かなかった。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '12';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4302'){
		if( strOrder === '1'){
			if( intRaceNum >= 12){
				if( strType === '1' ){
					strComment = 'バランス取れて上位グループ。特訓ではＳが届かなかった。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '12';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4327'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4327'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4327'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4327'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4336'){
		if( strOrder === '1'){
			if( intRaceNum >= 4){
				if( strType === '1' ){
					strComment = '悪くないが上には上いる。昨日の感触が今節で一番良かった';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '4';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4336'){
		if( strOrder === '1'){
			if( intRaceNum >= 4){
				if( strType === '1' ){
					strComment = '悪くないが上には上いる。昨日の感触が今節で一番良かった';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '4';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4336'){
		if( strOrder === '1'){
			if( intRaceNum >= 4){
				if( strType === '1' ){
					strComment = '悪くないが上には上いる。昨日の感触が今節で一番良かった';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '4';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4336'){
		if( strOrder === '1'){
			if( intRaceNum >= 4){
				if( strType === '1' ){
					strComment = '悪くないが上には上いる。昨日の感触が今節で一番良かった';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '4';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4411'){
		if( strOrder === '1'){
			if( intRaceNum >= 8){
				if( strType === '1' ){
					strComment = 'ペラ叩いたが気配下降。昨日の形に戻す。スタート行けてる';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '8';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4411'){
		if( strOrder === '1'){
			if( intRaceNum >= 8){
				if( strType === '1' ){
					strComment = 'ペラ叩いたが気配下降。昨日の形に戻す。スタート行けてる';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '8';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4411'){
		if( strOrder === '1'){
			if( intRaceNum >= 8){
				if( strType === '1' ){
					strComment = 'ペラ叩いたが気配下降。昨日の形に戻す。スタート行けてる';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '8';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4411'){
		if( strOrder === '1'){
			if( intRaceNum >= 8){
				if( strType === '1' ){
					strComment = 'ペラ叩いたが気配下降。昨日の形に戻す。スタート行けてる';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '8';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4417'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4417'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4417'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4417'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4422'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4422'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4422'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4422'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4424'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4424'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4424'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4424'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4430'){
		if( strOrder === '1'){
			if( intRaceNum >= 3){
				if( strType === '1' ){
					strComment = '直線は普通くらいで、出足系は悪くない。Ｓは今日は早い。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '3';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4430'){
		if( strOrder === '1'){
			if( intRaceNum >= 3){
				if( strType === '1' ){
					strComment = '直線は普通くらいで、出足系は悪くない。Ｓは今日は早い。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '3';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4430'){
		if( strOrder === '1'){
			if( intRaceNum >= 3){
				if( strType === '1' ){
					strComment = '直線は普通くらいで、出足系は悪くない。Ｓは今日は早い。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '3';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4430'){
		if( strOrder === '1'){
			if( intRaceNum >= 3){
				if( strType === '1' ){
					strComment = '直線は普通くらいで、出足系は悪くない。Ｓは今日は早い。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '3';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4504'){
		if( strOrder === '1'){
			if( intRaceNum >= 12){
				if( strType === '1' ){
					strComment = 'リング交換し出足は良い。伸び良い人いるけど一緒位ある。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '12';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4504'){
		if( strOrder === '1'){
			if( intRaceNum >= 12){
				if( strType === '1' ){
					strComment = 'リング交換し出足は良い。伸び良い人いるけど一緒位ある。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '12';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4504'){
		if( strOrder === '1'){
			if( intRaceNum >= 12){
				if( strType === '1' ){
					strComment = 'リング交換し出足は良い。伸び良い人いるけど一緒位ある。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '12';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4504'){
		if( strOrder === '1'){
			if( intRaceNum >= 12){
				if( strType === '1' ){
					strComment = 'リング交換し出足は良い。伸び良い人いるけど一緒位ある。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '12';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4518'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4518'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4518'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4518'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4538'){
		if( strOrder === '1'){
			if( intRaceNum >= 11){
				if( strType === '1' ){
					strComment = '伸びだけを求める調整で伸び良い。後半も３度でいきます。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '11';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4538'){
		if( strOrder === '1'){
			if( intRaceNum >= 11){
				if( strType === '1' ){
					strComment = '伸びだけを求める調整で伸び良い。後半も３度でいきます。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '11';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4538'){
		if( strOrder === '1'){
			if( intRaceNum >= 11){
				if( strType === '1' ){
					strComment = '伸びだけを求める調整で伸び良い。後半も３度でいきます。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '11';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4538'){
		if( strOrder === '1'){
			if( intRaceNum >= 11){
				if( strType === '1' ){
					strComment = '伸びだけを求める調整で伸び良い。後半も３度でいきます。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '11';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4656'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4656'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4656'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4656'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4677'){
		if( strOrder === '1'){
			if( intRaceNum >= 7){
				if( strType === '1' ){
					strComment = '直線はよくて普通。回り足は自分の中では気に入っている。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '7';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4677'){
		if( strOrder === '1'){
			if( intRaceNum >= 7){
				if( strType === '1' ){
					strComment = '直線はよくて普通。回り足は自分の中では気に入っている。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '7';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4677'){
		if( strOrder === '1'){
			if( intRaceNum >= 7){
				if( strType === '1' ){
					strComment = '直線はよくて普通。回り足は自分の中では気に入っている。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '7';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4677'){
		if( strOrder === '1'){
			if( intRaceNum >= 7){
				if( strType === '1' ){
					strComment = '直線はよくて普通。回り足は自分の中では気に入っている。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '7';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4700'){
		if( strOrder === '1'){
			if( intRaceNum >= 5){
				if( strType === '1' ){
					strComment = '準優入ると全然足負けしていた。ターン系や乗り味は良い。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '5';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4700'){
		if( strOrder === '1'){
			if( intRaceNum >= 5){
				if( strType === '1' ){
					strComment = '準優入ると全然足負けしていた。ターン系や乗り味は良い。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '5';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4700'){
		if( strOrder === '1'){
			if( intRaceNum >= 5){
				if( strType === '1' ){
					strComment = '準優入ると全然足負けしていた。ターン系や乗り味は良い。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '5';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4700'){
		if( strOrder === '1'){
			if( intRaceNum >= 5){
				if( strType === '1' ){
					strComment = '準優入ると全然足負けしていた。ターン系や乗り味は良い。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '5';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4743'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4743'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4743'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4743'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4757'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4757'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4757'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4757'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4813'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4813'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4813'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4813'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4857'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4857'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4857'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4857'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5084'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5084'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5084'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5084'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5289'){
		if( strOrder === '1'){
			if( intRaceNum >= 9){
				if( strType === '1' ){
					strComment = '舟足は中堅で前半回転不足だった。スタートは勘より早い。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '9';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5289'){
		if( strOrder === '1'){
			if( intRaceNum >= 9){
				if( strType === '1' ){
					strComment = '舟足は中堅で前半回転不足だった。スタートは勘より早い。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '9';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5289'){
		if( strOrder === '1'){
			if( intRaceNum >= 9){
				if( strType === '1' ){
					strComment = '舟足は中堅で前半回転不足だった。スタートは勘より早い。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '9';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5289'){
		if( strOrder === '1'){
			if( intRaceNum >= 9){
				if( strType === '1' ){
					strComment = '舟足は中堅で前半回転不足だった。スタートは勘より早い。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '9';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5294'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5294'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5294'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5294'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5319'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5319'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5319'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5319'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5321'){
		if( strOrder === '1'){
			if( intRaceNum >= 10){
				if( strType === '1' ){
					strComment = '前日と比較して舟足良くなった。リング交換し押し感求める';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '10';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5321'){
		if( strOrder === '1'){
			if( intRaceNum >= 10){
				if( strType === '1' ){
					strComment = '前日と比較して舟足良くなった。リング交換し押し感求める';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '10';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5321'){
		if( strOrder === '1'){
			if( intRaceNum >= 10){
				if( strType === '1' ){
					strComment = '前日と比較して舟足良くなった。リング交換し押し感求める';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '10';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5321'){
		if( strOrder === '1'){
			if( intRaceNum >= 10){
				if( strType === '1' ){
					strComment = '前日と比較して舟足良くなった。リング交換し押し感求める';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '10';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5338'){
		if( strOrder === '1'){
			if( intRaceNum >= 1){
				if( strType === '1' ){
					strComment = '足は普通の域を出ないので、回り足系重視でペラ叩き変えた';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '1';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5338'){
		if( strOrder === '1'){
			if( intRaceNum >= 1){
				if( strType === '1' ){
					strComment = '足は普通の域を出ないので、回り足系重視でペラ叩き変えた';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '1';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5338'){
		if( strOrder === '1'){
			if( intRaceNum >= 1){
				if( strType === '1' ){
					strComment = '足は普通の域を出ないので、回り足系重視でペラ叩き変えた';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '1';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5338'){
		if( strOrder === '1'){
			if( intRaceNum >= 1){
				if( strType === '1' ){
					strComment = '足は普通の域を出ないので、回り足系重視でペラ叩き変えた';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '1';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5371'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5371'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5371'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5371'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5382'){
		if( strOrder === '1'){
			if( intRaceNum >= 2){
				if( strType === '1' ){
					strComment = '足は悪くない。すごい乗りやすいし、良いと思います。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '2';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5382'){
		if( strOrder === '1'){
			if( intRaceNum >= 2){
				if( strType === '1' ){
					strComment = '足は悪くない。すごい乗りやすいし、良いと思います。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '2';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5382'){
		if( strOrder === '1'){
			if( intRaceNum >= 2){
				if( strType === '1' ){
					strComment = '足は悪くない。すごい乗りやすいし、良いと思います。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '2';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5382'){
		if( strOrder === '1'){
			if( intRaceNum >= 2){
				if( strType === '1' ){
					strComment = '足は悪くない。すごい乗りやすいし、良いと思います。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '2';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5421'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5421'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5421'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5421'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5449'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5449'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5449'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5449'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else{
	//例外
		strComment = '';
	}
	return strComment;
}
