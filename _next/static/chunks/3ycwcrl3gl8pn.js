(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,47274,a=>{"use strict";let b,c;var d=a.i(44148),e=a.i(33549),f=a.i(9648),g=a.i(56314),h=a.i(39440),i=a.i(36543),j=a.i(94027),k=i,l=i;let m=new l.VQ,n=new l.cE;class o extends l.Kx{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new l.ki([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new l.ki([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(a){let b=this.attributes.instanceStart,c=this.attributes.instanceEnd;return void 0!==b&&(b.applyMatrix4(a),c.applyMatrix4(a),b.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(a){let b;a instanceof Float32Array?b=a:Array.isArray(a)&&(b=new Float32Array(a));let c=new l.hC(b,6,1);return this.setAttribute("instanceStart",new l.Zq(c,3,0)),this.setAttribute("instanceEnd",new l.Zq(c,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(a,b=3){let c;a instanceof Float32Array?c=a:Array.isArray(a)&&(c=new Float32Array(a));let d=new l.hC(c,2*b,1);return this.setAttribute("instanceColorStart",new l.Zq(d,b,0)),this.setAttribute("instanceColorEnd",new l.Zq(d,b,b)),this}fromWireframeGeometry(a){return this.setPositions(a.attributes.position.array),this}fromEdgesGeometry(a){return this.setPositions(a.attributes.position.array),this}fromMesh(a){return this.fromWireframeGeometry(new l.nw(a.geometry)),this}fromLineSegments(a){let b=a.geometry;return this.setPositions(b.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new l.VQ);let a=this.attributes.instanceStart,b=this.attributes.instanceEnd;void 0!==a&&void 0!==b&&(this.boundingBox.setFromBufferAttribute(a),m.setFromBufferAttribute(b),this.boundingBox.union(m))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new l.L0),null===this.boundingBox&&this.computeBoundingBox();let a=this.attributes.instanceStart,b=this.attributes.instanceEnd;if(void 0!==a&&void 0!==b){let c=this.boundingSphere.center;this.boundingBox.getCenter(c);let d=0;for(let e=0,f=a.count;e<f;e++)n.fromBufferAttribute(a,e),d=Math.max(d,c.distanceToSquared(n)),n.fromBufferAttribute(b,e),d=Math.max(d,c.distanceToSquared(n));this.boundingSphere.radius=Math.sqrt(d),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(a){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(a)}}var p=i,q=a.i(58757),r=a.i(37689);class s extends p.Zg{constructor(a){super({type:"LineMaterial",uniforms:p.SP.clone(p.SP.merge([q.O.common,q.O.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new p.wq(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${r.f>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(a){this.uniforms.diffuse.value=a}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(a){!0===a?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(a){this.uniforms.linewidth.value=a}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(a){!!a!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===a?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(a){this.uniforms.dashScale.value=a}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(a){this.uniforms.dashSize.value=a}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(a){this.uniforms.dashOffset.value=a}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(a){this.uniforms.gapSize.value=a}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(a){this.uniforms.opacity.value=a}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(a){this.uniforms.resolution.value.copy(a)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(a){!!a!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===a?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(a)}}let t=r.f>=125?"uv1":"uv2",u=new k.$i,v=new k.cE,w=new k.cE,x=new k.$i,y=new k.$i,z=new k.$i,A=new k.cE,B=new k.nd,C=new k._i,D=new k.cE,E=new k.VQ,F=new k.L0,G=new k.$i;function H(a,b,d){return G.set(0,0,-b,1).applyMatrix4(a.projectionMatrix),G.multiplyScalar(1/G.w),G.x=c/d.width,G.y=c/d.height,G.applyMatrix4(a.projectionMatrixInverse),G.multiplyScalar(1/G.w),Math.abs(Math.max(G.x,G.y))}class I extends k.kE{constructor(a=new o,b=new s({color:0xffffff*Math.random()})){super(a,b),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let a=this.geometry,b=a.attributes.instanceStart,c=a.attributes.instanceEnd,d=new Float32Array(2*b.count);for(let a=0,e=0,f=b.count;a<f;a++,e+=2)v.fromBufferAttribute(b,a),w.fromBufferAttribute(c,a),d[e]=0===e?0:d[e-1],d[e+1]=d[e]+v.distanceTo(w);let e=new k.hC(d,2,1);return a.setAttribute("instanceDistanceStart",new k.Zq(e,1,0)),a.setAttribute("instanceDistanceEnd",new k.Zq(e,1,1)),this}raycast(a,d){let e,f,g=this.material.worldUnits,h=a.camera;null!==h||g||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let i=void 0!==a.params.Line2&&a.params.Line2.threshold||0;b=a.ray;let j=this.matrixWorld,l=this.geometry,m=this.material;if(c=m.linewidth+i,null===l.boundingSphere&&l.computeBoundingSphere(),F.copy(l.boundingSphere).applyMatrix4(j),g)e=.5*c;else{let a=Math.max(h.near,F.distanceToPoint(b.origin));e=H(h,a,m.resolution)}if(F.radius+=e,!1!==b.intersectsSphere(F)){if(null===l.boundingBox&&l.computeBoundingBox(),E.copy(l.boundingBox).applyMatrix4(j),g)f=.5*c;else{let a=Math.max(h.near,E.distanceToPoint(b.origin));f=H(h,a,m.resolution)}E.expandByScalar(f),!1!==b.intersectsBox(E)&&(g?function(a,d){let e=a.matrixWorld,f=a.geometry,g=f.attributes.instanceStart,h=f.attributes.instanceEnd,i=Math.min(f.instanceCount,g.count);for(let f=0;f<i;f++){C.start.fromBufferAttribute(g,f),C.end.fromBufferAttribute(h,f),C.applyMatrix4(e);let i=new k.cE,j=new k.cE;b.distanceSqToSegment(C.start,C.end,j,i),j.distanceTo(i)<.5*c&&d.push({point:j,pointOnLine:i,distance:b.origin.distanceTo(j),object:a,face:null,faceIndex:f,uv:null,[t]:null})}}(this,d):function(a,d,e){let f=d.projectionMatrix,g=a.material.resolution,h=a.matrixWorld,i=a.geometry,j=i.attributes.instanceStart,l=i.attributes.instanceEnd,m=Math.min(i.instanceCount,j.count),n=-d.near;b.at(1,z),z.w=1,z.applyMatrix4(d.matrixWorldInverse),z.applyMatrix4(f),z.multiplyScalar(1/z.w),z.x*=g.x/2,z.y*=g.y/2,z.z=0,A.copy(z),B.multiplyMatrices(d.matrixWorldInverse,h);for(let d=0;d<m;d++){if(x.fromBufferAttribute(j,d),y.fromBufferAttribute(l,d),x.w=1,y.w=1,x.applyMatrix4(B),y.applyMatrix4(B),x.z>n&&y.z>n)continue;if(x.z>n){let a=x.z-y.z,b=(x.z-n)/a;x.lerp(y,b)}else if(y.z>n){let a=y.z-x.z,b=(y.z-n)/a;y.lerp(x,b)}x.applyMatrix4(f),y.applyMatrix4(f),x.multiplyScalar(1/x.w),y.multiplyScalar(1/y.w),x.x*=g.x/2,x.y*=g.y/2,y.x*=g.x/2,y.y*=g.y/2,C.start.copy(x),C.start.z=0,C.end.copy(y),C.end.z=0;let i=C.closestPointToPointParameter(A,!0);C.at(i,D);let m=k.rB.lerp(x.z,y.z,i),o=m>=-1&&m<=1,p=A.distanceTo(D)<.5*c;if(o&&p){C.start.fromBufferAttribute(j,d),C.end.fromBufferAttribute(l,d),C.start.applyMatrix4(h),C.end.applyMatrix4(h);let c=new k.cE,f=new k.cE;b.distanceSqToSegment(C.start,C.end,f,c),e.push({point:f,pointOnLine:c,distance:b.origin.distanceTo(f),object:a,face:null,faceIndex:d,uv:null,[t]:null})}}}(this,h,d))}}onBeforeRender(a){let b=this.material.uniforms;b&&b.resolution&&(a.getViewport(u),this.material.uniforms.resolution.value.set(u.z,u.w))}}class J extends o{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(a){let b=a.length-3,c=new Float32Array(2*b);for(let d=0;d<b;d+=3)c[2*d]=a[d],c[2*d+1]=a[d+1],c[2*d+2]=a[d+2],c[2*d+3]=a[d+3],c[2*d+4]=a[d+4],c[2*d+5]=a[d+5];return super.setPositions(c),this}setColors(a,b=3){let c=a.length-b,d=new Float32Array(2*c);if(3===b)for(let e=0;e<c;e+=b)d[2*e]=a[e],d[2*e+1]=a[e+1],d[2*e+2]=a[e+2],d[2*e+3]=a[e+3],d[2*e+4]=a[e+4],d[2*e+5]=a[e+5];else for(let e=0;e<c;e+=b)d[2*e]=a[e],d[2*e+1]=a[e+1],d[2*e+2]=a[e+2],d[2*e+3]=a[e+3],d[2*e+4]=a[e+4],d[2*e+5]=a[e+5],d[2*e+6]=a[e+6],d[2*e+7]=a[e+7];return super.setColors(d,b),this}fromLine(a){let b=a.geometry;return this.setPositions(b.attributes.position.array),this}}class K extends I{constructor(a=new J,b=new s({color:0xffffff*Math.random()})){super(a,b),this.isLine2=!0,this.type="Line2"}}let L=h.forwardRef(function({points:a,color:b=0xffffff,vertexColors:c,linewidth:d,lineWidth:e,segments:f,dashed:k,...l},m){var n,p;let q=(0,j.f)(a=>a.size),r=h.useMemo(()=>f?new I:new K,[f]),[t]=h.useState(()=>new s),u=(null==c||null==(n=c[0])?void 0:n.length)===4?4:3,v=h.useMemo(()=>{let d=f?new o:new J,e=a.map(a=>{let b=Array.isArray(a);return a instanceof i.cE||a instanceof i.$i?[a.x,a.y,a.z]:a instanceof i.wq?[a.x,a.y,0]:b&&3===a.length?[a[0],a[1],a[2]]:b&&2===a.length?[a[0],a[1],0]:a});if(d.setPositions(e.flat()),c){b=0xffffff;let a=c.map(a=>a instanceof i.Es?a.toArray():a);d.setColors(a.flat(),u)}return d},[a,f,c,u]);return h.useLayoutEffect(()=>{r.computeLineDistances()},[a,r]),h.useLayoutEffect(()=>{k?t.defines.USE_DASH="":delete t.defines.USE_DASH,t.needsUpdate=!0},[k,t]),h.useEffect(()=>()=>{v.dispose(),t.dispose()},[v]),h.createElement("primitive",(0,g.f)({object:r,ref:m},l),h.createElement("primitive",{object:v,attach:"geometry"}),h.createElement("primitive",(0,g.f)({object:t,attach:"material",color:b,vertexColors:!!c,resolution:[q.width,q.height],linewidth:null!=(p=null!=d?d:e)?p:1,dashed:k,transparent:4===u},l)))});var M=a.i(9531),N=a.i(9984),O=a.i(35344);let P=[[.552,.1109],[.541,.1139],[.529,.1072],[.519,.1057],[.513,.1064],[.501,.1147],[.492,.1124],[.482,.1162],[.478,.1154],[.474,.1184],[.466,.1184],[.457,.1229],[.447,.1319],[.444,.1319],[.437,.1357],[.432,.1349],[.423,.1379],[.409,.1477],[.41,.1507],[.398,.1679],[.396,.1762],[.391,.1799],[.385,.1919],[.391,.2001],[.389,.2046],[.392,.2121],[.393,.2241],[.397,.2271],[.399,.2309],[.398,.2361],[.401,.2384],[.401,.2436],[.398,.2474],[.403,.2549],[.402,.2586],[.404,.2601],[.405,.2744],[.411,.2916],[.41,.3021],[.419,.3088],[.419,.3148],[.422,.3186],[.422,.3291],[.428,.3336],[.431,.3411],[.439,.3463],[.416,.3718],[.41,.3763],[.389,.3808],[.356,.3928],[.281,.4153],[.263,.4228],[.255,.4243],[.234,.4393],[.226,.4498],[.224,.458],[.207,.4783],[.196,.4963],[.19,.512],[.189,.5217],[.17,.5577],[.165,.5787],[.15,.6162],[.147,.6364],[.132,.6574],[.131,.6664],[.135,.6799],[.134,.6964],[.13,.7016],[.131,.7136],[.135,.7279],[.135,.7399],[.133,.7429],[.135,.7519],[.132,.7564],[.132,.7654],[.14,.7789],[.141,.7849],[.146,.7886],[.155,.7909],[.163,.7976],[.164,.8028],[.176,.8238],[.212,.8793],[.222,.9048],[.233,.9183],[.233,.922],[.24,.931],[.245,.949],[.252,.9625],[.249,.9723],[.25,.9963],[.741,.9963],[.747,.9715],[.751,.9678],[.766,.9378],[.784,.91],[.786,.8996],[.788,.8981],[.789,.8906],[.797,.8688],[.799,.8673],[.814,.8336],[.819,.8268],[.822,.8171],[.828,.8118],[.833,.8111],[.837,.8081],[.838,.8051],[.844,.7999],[.847,.7931],[.846,.7819],[.849,.7766],[.849,.7676],[.844,.7616],[.843,.7526],[.845,.7339],[.849,.7196],[.847,.7031],[.858,.6852],[.86,.6582],[.851,.6454],[.851,.6424],[.847,.6364],[.844,.6147],[.835,.5825],[.826,.5615],[.819,.5225],[.806,.4805],[.799,.4648],[.785,.4445],[.782,.437],[.767,.4258],[.718,.4078],[.622,.3793],[.615,.3741],[.596,.3508],[.59,.3463],[.591,.3403],[.596,.3358],[.598,.3298],[.603,.3261],[.607,.3171],[.613,.3111],[.613,.3043],[.629,.2954],[.628,.2864],[.63,.2661],[.627,.2481],[.63,.2399],[.635,.2354],[.633,.2264],[.631,.2249],[.633,.2219],[.633,.2136],[.639,.2076],[.641,.1994],[.654,.1882],[.658,.1822],[.661,.1739],[.661,.1672],[.657,.1664],[.653,.1709],[.648,.1709],[.643,.1672],[.644,.1582],[.636,.1477],[.618,.1379],[.607,.1372],[.592,.1252],[.585,.1267],[.567,.1154]],Q=[[[.732,.8051],[.737,.8111],[.739,.8223],[.736,.8268],[.737,.8358],[.735,.8463],[.732,.8501],[.732,.8628],[.73,.8643],[.729,.8696],[.724,.8718],[.721,.8696],[.713,.8553],[.71,.8351],[.727,.8171],[.726,.8066],[.728,.8051]],[[.716,.6469],[.72,.6492],[.726,.6604],[.726,.6634],[.731,.6694],[.731,.6747],[.728,.6777],[.725,.6889],[.726,.7024],[.733,.7091],[.737,.7091],[.745,.7144],[.743,.7181],[.738,.7196],[.733,.7264],[.733,.7451],[.731,.7466],[.733,.7616],[.728,.7669],[.728,.7931],[.73,.7946],[.73,.7984],[.726,.8013],[.72,.7984],[.717,.7894],[.713,.7856],[.713,.7436],[.708,.7219],[.71,.7174],[.707,.7114],[.706,.6942],[.702,.6822],[.702,.6724],[.706,.6687],[.71,.6499]],[[.284,.6252],[.288,.6282],[.288,.6349],[.294,.6492],[.3,.6544],[.3,.6619],[.297,.6732],[.297,.6904],[.299,.6979],[.288,.7129],[.289,.7159],[.285,.7226],[.285,.7279],[.282,.7324],[.28,.7421],[.277,.7444],[.278,.7481],[.274,.7631],[.274,.7759],[.278,.7841],[.282,.7871],[.282,.7939],[.276,.7999],[.272,.8081],[.272,.8126],[.277,.8208],[.29,.8298],[.29,.8516],[.286,.8546],[.285,.8583],[.281,.8606],[.272,.8486],[.269,.8366],[.266,.8336],[.266,.8291],[.263,.8253],[.261,.8148],[.257,.8066],[.255,.7961],[.257,.7924],[.255,.7909],[.254,.7856],[.262,.7766],[.26,.7736],[.261,.7631],[.259,.7496],[.255,.7384],[.249,.7324],[.25,.7279],[.248,.7264],[.247,.7166],[.242,.7144],[.24,.7084],[.245,.7039],[.252,.7024],[.258,.6957],[.258,.6874],[.254,.6807],[.253,.6732],[.269,.6582],[.269,.6522],[.274,.6454],[.274,.6327],[.278,.6282]]];var R=a.i(13684);let S=`
  varying vec2 vUv;
  varying float vNz;
  varying vec3 vN;
  void main() {
    vUv = uv;
    vNz = normal.z;
    vN = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,T=`
  uniform sampler2D uMap;
  uniform sampler2D uBack;
  varying vec2 vUv;
  varying float vNz;
  varying vec3 vN;
  void main() {
    // front: the front photo; back: the back photo, both untouched
    vec4 tex = vNz > 0.5 ? texture2D(uMap, vUv) : texture2D(uBack, vUv);
    if (tex.a < 0.35) discard;
    // the photo is cut at the thighs: let it dissolve instead of ending on a hard line
    gl_FragColor = vec4(tex.rgb, smoothstep(0.0, 0.17, vUv.y));
    #include <colorspace_fragment>
  }
`;function U(){let[a,b]=(0,O.f)(i.H5,["/images/portrait-cutout.webp","/images/portrait-back.webp"]),c=(0,h.useMemo)(()=>(function(){let a=([a,b])=>new i.wq((a-.5)*3.3,(.5-b)*4.4022),b=new i.Ow(P.map(a));b.holes=Q.map(b=>new i.pB(b.map(a)));let c=new i.Jy(b,{depth:.025,bevelEnabled:!1,curveSegments:2});c.translate(0,0,-.0125);let d=c.attributes.position,e=new Float32Array(2*d.count);for(let a=0;a<d.count;a++)e[2*a]=d.getX(a)/3.3+.5,e[2*a+1]=d.getY(a)/4.4022+.5;return c.setAttribute("uv",new i.f5(e,2)),c.computeVertexNormals(),c})(),[]),e=(0,h.useMemo)(()=>{for(let c of[a,b])c.colorSpace=i.nj,c.anisotropy=16;return new i.Zg({vertexShader:S,fragmentShader:T,uniforms:{uMap:{value:a},uBack:{value:b}},transparent:!0})},[a,b]),f=(0,h.useMemo)(()=>new i.aV({color:"#3b3b3f",metalness:0,roughness:.9}),[]);return(0,d.jsx)("mesh",{geometry:c,material:[e,f]})}function V({m:a,spin:b}){let c=(0,h.useRef)(null),e=(0,h.useMemo)(()=>{let b=new i.H5;return Array.from({length:a.count},(a,c)=>{let d=b.load(`/turntable/f_${String(c).padStart(3,"0")}.webp`);return d.colorSpace=i.nj,d.anisotropy=16,d})},[a]),f=a.width/a.height*4.9;return(0,N.f)(()=>{let d=b.current;if(!d||!c.current)return;let f=e[(Math.round(a.direction*d.angle/R.Q*a.count)%a.count+a.count)%a.count];f.image&&c.current.map!==f&&(c.current.map=f,c.current.needsUpdate=!0)}),(0,d.jsxs)("mesh",{position:[0,-.2,0],children:[(0,d.jsx)("planeGeometry",{args:[f,4.9]}),(0,d.jsx)("meshBasicMaterial",{ref:c,transparent:!0,alphaTest:.5,toneMapped:!1})]})}let W=Math.PI/2-2.6*R.Q%R.Q;function X(a,b){let c=2.6*a*R.Q+W,d=1.22+.36*Math.sin(Math.min(Math.max(a,0),1)*Math.PI)**.8,e=-2.25+2.75*a+.05*Math.sin(a*R.Q*5);return b.set(d*Math.sin(c),e,d*Math.cos(c))}function Y(a,b,c){return X(a+.004,b),X(a-.004,c),b.sub(c).normalize()}function Z({run:a,groups:b,reduce:c}){(0,N.f)(d=>{let e=a.current;if(!e)return;let f=d.clock.elapsedTime;if(e.time=f,c)return void Object.assign(e,{head:1,drain:0,group:0,on:!0});let g=f%10/9.5;e.group=Math.floor(f/10)%b,e.on=g<=1,e.head=-.28+(1.6- -.28)*Math.min(g,1),e.drain=Math.min(Math.max((e.head-1)/.6,0),1)});let d=(0,h.useMemo)(()=>new i.cE,[]);return(0,N.f)(()=>{let b=a.current;if(!b)return;let c=Math.min(b.head,1);X(c,b.pos),Y(c,b.dir,d),b.mouth.copy(b.pos).addScaledVector(b.dir,.46)}),null}let $=`
  uniform float uHead;
  uniform float uLen;
  uniform float uU0;
  uniform float uR;
  uniform float uTime;
  varying float vS;
  varying float vF;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    float u = mix(uU0, 1.0, uv.x);
    float s = (u - (uHead - uLen)) / uLen; // 0 tail .. 1 head
    vS = s;
    float w = clamp(s, 0.0, 1.0);
    // thin tail, full body, rounded head
    float taper = pow(w, 0.75) * (1.0 - 0.55 * smoothstep(0.9, 1.0, w));
    // flame tongues licking round the body
    float ang = uv.y * 6.2832;
    float f = 0.5 + 0.5 * sin(u * 95.0 - uTime * 12.0 + ang * 2.0) * sin(u * 41.0 - uTime * 7.0 + ang * 3.0);
    vF = f;
    float k = taper * (0.8 + 0.55 * f * (1.0 - 0.4 * w));
    vec3 p = position + normal * uR * (k - 1.0);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vN = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`,_=`
  uniform float uTime;
  uniform float uSpeed;
  varying float vS;
  varying float vF;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    if (vS < 0.0 || vS > 1.0) discard;
    float rim = pow(1.0 - abs(dot(normalize(vN), vView)), 1.5);
    // electric blue tail, violet body, fire at the head
    vec3 blue = vec3(0.11, 0.25, 0.92);
    vec3 violet = vec3(0.47, 0.2, 0.95);
    vec3 ember = vec3(1.0, 0.33, 0.08);
    vec3 hot = vec3(1.0, 0.78, 0.36);
    vec3 col = mix(blue, violet, smoothstep(0.05, 0.5, vS));
    col = mix(col, ember, smoothstep(0.55, 0.85, vS));
    col = mix(col, hot, smoothstep(0.88, 1.0, vS) * (1.0 - rim));
    // scales of light running back along the body
    float band = smoothstep(0.8, 1.0, fract(vS * 16.0 + uTime * 3.0));
    col += band * 0.14 + vF * 0.1 + uSpeed * 0.1;
    col = mix(col, col * 0.55, rim * 0.5);
    float a = smoothstep(0.0, 0.3, vS) * (0.7 + 0.3 * vF);
    gl_FragColor = vec4(col, a);
  }
`;function aa({run:a,ctl:b}){let c=(0,h.useMemo)(()=>{let a=new i.cE,b=Array.from({length:260},(b,c)=>X(-.28+1.28*c/259,a).clone());return new i.Dn(new i.$7(b),1100,.1,24,!1)},[]),e=(0,h.useMemo)(()=>new i.Zg({vertexShader:$,fragmentShader:_,uniforms:{uHead:{value:-.28},uLen:{value:.6},uU0:{value:-.28},uR:{value:.1},uTime:{value:0},uSpeed:{value:0}},transparent:!0,depthWrite:!1}),[]),f=(0,h.useRef)(null);return(0,N.f)(()=>{let c=a.current;c&&f.current&&(f.current.visible=c.on,e.uniforms.uHead.value=c.head,e.uniforms.uTime.value=c.time,e.uniforms.uSpeed.value=b.current?.speed??0)}),(0,d.jsx)("mesh",{ref:f,geometry:c,material:e,renderOrder:2})}function ab(a){let b=document.createElement("canvas");b.width=b.height=128;let c=b.getContext("2d"),d=c.createRadialGradient(64,64,0,64,64,64);for(let[b,c]of a)d.addColorStop(b,c);c.fillStyle=d,c.fillRect(0,0,128,128);let e=new i.Nk(b);return e.colorSpace=i.nj,e}let ac=new i.cE(0,1,0);function ad(a,b,c,d){let e=new i.e0(d,c,5,1).translate(0,c/2,0);return e.applyQuaternion(new i.as().setFromUnitVectors(ac,new i.cE(...b).normalize())),e.translate(...a)}function ae({run:a}){let b=(0,h.useMemo)(()=>({scale:new i.aV({color:"#ff6a1f",emissive:"#ff3300",emissiveIntensity:.55,roughness:.38,metalness:.25,flatShading:!0}),dark:new i.aV({color:"#c2260f",emissive:"#7a1100",emissiveIntensity:.5,roughness:.5,flatShading:!0}),horn:new i.aV({color:"#4b36ff",emissive:"#2445e0",emissiveIntensity:.6,roughness:.3,metalness:.4,flatShading:!0}),eye:new i.p$({color:"#fff4b0",toneMapped:!1})}),[]),c=(0,h.useRef)(null),e=(0,h.useRef)(null),f=(0,h.useRef)(null),g=(0,h.useRef)(null),j=(0,h.useMemo)(()=>{let a=new i.Pg(.2,1).scale(1,.72,1.2),b=new i.o1(.075,.14,.38,6,1).rotateX(Math.PI/2).translate(0,.02,.27),c=new i.Pg(.075,0).scale(1.1,.7,1).translate(0,.03,.45),d=new i.o1(.05,.11,.32,6,1).rotateX(Math.PI/2).translate(0,-.02,.16),e=[ad([.1,.1,-.06],[.35,.55,-1],.42,.045),ad([-.1,.1,-.06],[-.35,.55,-1],.42,.045),ad([.15,-.02,-.02],[.7,-.05,-1],.24,.03),ad([-.15,-.02,-.02],[-.7,-.05,-1],.24,.03)],f=[ad([.08,.12,.13],[.3,.6,-.6],.12,.025),ad([-.08,.12,.13],[-.3,.6,-.6],.12,.025)],g=[0,1,2,3].map(a=>ad([0,.12-.015*a,-.14-.12*a],[0,.75,-1],.24-.03*a,.04)),h=[new i.Gu(.034,12,12).translate(.105,.07,.13),new i.Gu(.034,12,12).translate(-.105,.07,.13)],j=[ad([.05,-.03,.4],[0,-1,.2],.08,.015),ad([-.05,-.03,.4],[0,-1,.2],.08,.015)],k=a=>new i.Dn(new i.$7([new i.cE(.07*a,-.01,.44),new i.cE(.26*a,-.08,.3),new i.cE(.38*a,-.02,0),new i.cE(.5*a,.08,-.35),new i.cE(.58*a,.02,-.6)]),40,.011,5,!1);return{skull:a,snout:b,nose:c,jawG:d,horns:e,brows:f,mane:g,eyes:h,fang:j,whiskers:[k(1),k(-1)]}},[]),k=(0,h.useMemo)(()=>ab([[0,"rgba(255,246,220,1)"],[.25,"rgba(255,170,60,0.85)"],[.55,"rgba(255,80,20,0.3)"],[1,"rgba(255,60,20,0)"]]),[]),l=(0,h.useMemo)(()=>ab([[0,"rgba(90,120,255,0)"],[.55,"rgba(90,120,255,0)"],[.72,"rgba(70,100,255,0.75)"],[1,"rgba(70,100,255,0)"]]),[]),m=(0,h.useMemo)(()=>new i.nd,[]),n=(0,h.useMemo)(()=>new i.cE,[]),o=(0,h.useMemo)(()=>new i.as,[]);return(0,N.f)(()=>{let b=a.current,d=c.current;if(b&&d&&(d.visible=b.on&&b.head>-.12&&b.drain<.999,m.lookAt(n.copy(b.pos).add(b.dir),b.pos,ac),d.quaternion.setFromRotationMatrix(m),o.setFromAxisAngle(ac,.18*Math.sin(2.1*b.time)),d.quaternion.multiply(o),d.position.copy(b.pos),d.scale.setScalar(1.15*(1-b.drain)+1e-4),e.current&&(e.current.rotation.x=.16+.22*Math.max(Math.sin(3.4*b.time),0)**2),f.current&&(f.current.position.copy(b.mouth),f.current.visible=d.visible,f.current.scale.setScalar((.42+.08*Math.sin(23*b.time))*(1-b.drain))),g.current)){let a=b.drain;g.current.position.copy(b.pos),g.current.visible=b.on&&a>0,g.current.scale.setScalar(.4+2.6*a),g.current.material.opacity=Math.sin(Math.min(1.4*a,1)*Math.PI)}}),(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("group",{ref:c,renderOrder:4,children:[(0,d.jsx)("mesh",{geometry:j.skull,material:b.scale}),(0,d.jsx)("mesh",{geometry:j.snout,material:b.scale}),(0,d.jsx)("mesh",{geometry:j.nose,material:b.dark}),(0,d.jsx)("group",{ref:e,position:[0,-.07,.06],children:(0,d.jsx)("mesh",{geometry:j.jawG,material:b.dark})}),j.horns.map((a,c)=>(0,d.jsx)("mesh",{geometry:a,material:b.horn},`h${c}`)),j.brows.map((a,c)=>(0,d.jsx)("mesh",{geometry:a,material:b.horn},`b${c}`)),j.mane.map((a,c)=>(0,d.jsx)("mesh",{geometry:a,material:b.scale},`m${c}`)),j.fang.map((a,c)=>(0,d.jsx)("mesh",{geometry:a,material:b.eye},`f${c}`)),j.eyes.map((a,c)=>(0,d.jsx)("mesh",{geometry:a,material:b.eye},`e${c}`)),j.whiskers.map((a,c)=>(0,d.jsx)("mesh",{geometry:a,material:b.horn},`w${c}`))]}),(0,d.jsx)("sprite",{ref:f,renderOrder:4,children:(0,d.jsx)("spriteMaterial",{map:k,transparent:!0,depthWrite:!1,toneMapped:!1})}),(0,d.jsx)("sprite",{ref:g,renderOrder:4,children:(0,d.jsx)("spriteMaterial",{map:l,transparent:!0,depthWrite:!1,toneMapped:!1})})]})}function af({run:a}){let b=(0,h.useRef)(null),c=(0,h.useMemo)(()=>new i.e0(1,1,4,1).translate(0,.5,0),[]),e=(0,h.useMemo)(()=>new i.p$({toneMapped:!1}),[]),f=(0,h.useMemo)(()=>({p:new i.cE,t:new i.cE,o:new i.cE,d:new i.cE,x:new i.cE,q:new i.as,s:new i.cE,m:new i.nd,c:new i.Es,violet:new i.Es("#6a34f5"),ember:new i.Es("#ff5a1a")}),[]);return(0,N.f)(()=>{let c=a.current,d=b.current;if(!c||!d||(d.visible=c.on,!c.on))return;let{p:e,t:g,o:h,d:i,x:j,q:k,s:l,m,c:n,violet:o,ember:p}=f;for(let a=0;a<34;a++){let b=.1+.8*a/33,f=c.head-.6+.6*b,q=f>-.28&&f<1;X(Math.min(Math.max(f,-.28),1),e),Y(Math.min(Math.max(f,-.28),1),g,j),h.set(e.x,0,e.z).normalize().multiplyScalar(.45).add(ac).normalize();let r=!!q*b**.75;i.copy(h).addScaledVector(g,-.7).normalize(),k.setFromUnitVectors(ac,i),e.addScaledVector(h,.1*r*.7);let s=.85+.15*Math.sin(14*c.time+1.7*a);l.set(.045*r,.24*r*s,.045*r),m.compose(e,k,l),d.setMatrixAt(a,m),d.setColorAt(a,n.copy(o).lerp(p,Math.min(Math.max((b-.35)/.5,0),1)))}d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}),(0,d.jsx)("instancedMesh",{ref:b,args:[c,e,34],renderOrder:3,frustumCulled:!1})}function ag({run:a,seed:b}){let c=(0,h.useRef)(null),e=(0,h.useMemo)(()=>({next:0}),[]),f=(0,h.useMemo)(()=>new i.cE,[]),g=(0,h.useMemo)(()=>new i.cE,[]),j=(0,h.useMemo)(()=>new i.cE,[]),k=(0,h.useMemo)(()=>new i.cE,[]),l=(0,h.useMemo)(()=>Array.from({length:9},()=>[0,0,0]),[]);return(0,N.f)(()=>{let d=a.current,h=c.current;if(!d||!h)return;let l=d.on&&d.head>.02&&d.drain<.9;if(d.time<e.next){l||(h.visible=!1);return}if(e.next=d.time+.06+.1*Math.random(),h.visible=l&&.7>Math.random(),!h.visible)return;let m=Math.min(d.head,1)-.6*Math.random()*.75;if(m<0){h.visible=!1;return}X(m,f),b%2==0?g.set(Math.random()-.5,.8*Math.random()-.2,Math.random()-.5).normalize().multiplyScalar(.45+.5*Math.random()).add(f):X(Math.max(m-.05-.15*Math.random(),0),g),k.subVectors(g,f).cross(i.t.DEFAULT_UP).normalize();let n=[];for(let a=0;a<9;a++){let b=a/8;j.lerpVectors(f,g,b);let c=0===a||8===a?0:(Math.random()-.5)*.22;j.addScaledVector(k,c),j.y+=(Math.random()-.5)*.08*Math.sin(b*Math.PI),n.push(j.x,j.y,j.z)}h.geometry.setPositions(n),h.material.opacity=.55+.45*Math.random()}),(0,d.jsx)(L,{ref:c,points:l,color:b%2==0?"#3a5cff":"#7b3dff",lineWidth:b%2==0?2:1.4,transparent:!0,depthWrite:!1,renderOrder:3,visible:!1})}function ah({tool:a,group:b,slot:c,count:e,run:f}){var g;let k,l=(0,h.useRef)(null),m=(g=a.src,k=(0,h.useMemo)(()=>{let a=document.createElement("canvas");a.width=a.height=512;let b=new i.Nk(a);return b.colorSpace=i.nj,b.anisotropy=16,b},[]),(0,h.useEffect)(()=>{let a=k.image.getContext("2d"),b=a.createRadialGradient(200,170,20,256,256,300);b.addColorStop(0,"#ffffff"),b.addColorStop(1,"#f3f3f1"),a.fillStyle=b,a.fillRect(0,0,512,512);let c=new Image;c.onload=()=>{a.drawImage(c,91,91,330,330),k.needsUpdate=!0},c.src=g,k.needsUpdate=!0},[g,k]),k),{camera:n}=(0,j.f)(),o=(0,h.useMemo)(()=>new i.o1(.25,.25,.06,96,1).rotateX(Math.PI/2),[]),p=(0,h.useMemo)(()=>{let a=new i.Ox({color:"#d8d9de",metalness:1,roughness:.18,envMapIntensity:1.4}),b=new i.p$({map:m,toneMapped:!1});return[a,b,b]},[m]),q=(0,h.useMemo)(()=>new i.fa(.247,.009,16,96),[]),r=(0,h.useMemo)(()=>new i.cE,[]),s=(0,h.useMemo)(()=>new i.as,[]),t=(0,h.useMemo)(()=>new i.as,[]),u=(0,h.useMemo)(()=>new i.cE,[]);return(0,N.f)(()=>{let a=l.current,d=f.current;if(!a||!d)return;if(!d.on||b>=0&&d.group!==b){a.visible=!1;return}let g=(c+.8)/(e+.5)*.6*.9,h=d.head-g;if(a.visible=h<1,!a.visible)return;X(h,r),a.parent.worldToLocal(u.copy(n.position)),a.position.copy(r).addScaledVector(u.sub(r).normalize(),1.6*.1);let j=(.82+.18*(1-g/.6))*Math.min((1-h)/.05,1);a.scale.setScalar(Math.max(j,1e-4)),a.parent.getWorldQuaternion(t),a.quaternion.copy(t.invert()).multiply(n.quaternion),s.setFromAxisAngle(i.t.DEFAULT_UP,.12*Math.sin(2.6*h*R.Q+W)),a.quaternion.multiply(s)}),(0,d.jsxs)("group",{ref:l,visible:!1,renderOrder:5,children:[(0,d.jsx)("mesh",{geometry:o,material:p}),(0,d.jsx)("mesh",{geometry:q,position:[0,0,.03],material:p[0]})]})}function ai({core:a,groups:b,ctl:c,reduce:e}){let f=a.length+Math.max(...b.map(a=>a.length)),g=(b,c)=>b<a.length?2*b+ +!c:a.length+b,j=(0,h.useRef)(null),k=(0,h.useRef)({head:-.28,drain:0,group:0,on:!1,time:0,pos:new i.cE,dir:new i.cE(0,0,1),mouth:new i.cE});return(0,N.f)(()=>{let a=c.current;j.current&&a&&(j.current.rotation.y=a.twist)}),(0,d.jsxs)("group",{ref:j,children:[(0,d.jsx)(Z,{run:k,groups:b.length,reduce:e}),(0,d.jsx)(aa,{run:k,ctl:c}),(0,d.jsx)(ae,{run:k}),(0,d.jsx)(af,{run:k}),!e&&[0,1,2,3].map(a=>(0,d.jsx)(ag,{run:k,seed:a},a)),a.map((a,b)=>(0,d.jsx)(ah,{tool:a,group:-1,slot:g(b,!0),count:f,run:k},a.name)),b.map((a,b)=>a.map((a,c)=>(0,d.jsx)(ah,{tool:a,group:b,slot:g(c,!1),count:f,run:k},a.name)))]})}function aj({spin:a,reduce:b,standee:c}){return(0,N.f)((d,e)=>{let f=a.current;f&&((0,R.U)(f,Math.min(e,.05),b,performance.now()),c.current&&(c.current.rotation.y=f.angle,c.current.position.y=b?0:.025*Math.sin(.9*d.clock.elapsedTime)))}),null}a.s(["Scene3D",0,function({spin:a,ctl:b,core:c,groups:g,frames:i,reduce:j,active:k}){let l=(0,h.useRef)(null);return(0,d.jsxs)(M.f,{dpr:[1,2.5],frameloop:k?"always":"demand",camera:{fov:30,position:[0,1.9,8.7]},onCreated:({camera:a})=>a.lookAt(0,-.3,0),gl:{alpha:!0,antialias:!0,powerPreference:"high-performance"},className:"!absolute inset-0","aria-label":"Gopikanth Tirumani, with the tools he works with orbiting around him",role:"img",children:[(0,d.jsx)("ambientLight",{intensity:.6}),(0,d.jsx)("directionalLight",{position:[-3,4,6],intensity:2}),(0,d.jsx)("directionalLight",{position:[4,2,-4],intensity:1.2,color:"#c9d2ff"}),(0,d.jsxs)(e.f,{resolution:256,frames:1,children:[(0,d.jsx)(f.f,{form:"rect",intensity:3,position:[0,4,4],scale:[8,2,1]}),(0,d.jsx)(f.f,{form:"rect",intensity:2,position:[-5,1,2],"rotation-y":Math.PI/2,scale:[6,3,1]}),(0,d.jsx)(f.f,{form:"rect",intensity:1.5,position:[5,0,2],"rotation-y":-Math.PI/2,scale:[6,3,1]}),(0,d.jsx)(f.f,{form:"ring",color:"#2445e0",intensity:2,position:[0,2,-6],scale:3})]}),(0,d.jsx)(aj,{spin:a,reduce:j,standee:l}),(0,d.jsxs)(h.Suspense,{fallback:null,children:[i?(0,d.jsx)(V,{m:i,spin:a}):(0,d.jsx)("group",{ref:l,renderOrder:1,children:(0,d.jsx)(U,{})}),(0,d.jsx)(ai,{core:c,groups:g,ctl:b,reduce:j})]})]})}],47274)},73891,function(a){a.n(a.i(47274))}]);