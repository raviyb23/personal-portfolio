
import { useEffect, useRef } from 'react';
import Globe from 'globe.gl';

function MySpecialPlace() {
    const globeRef = useRef(null);

    useEffect(() => {
        const container = globeRef.current;
        if (!container) return;

        const globe = Globe()(container)
            .globeImageUrl(
                '//unpkg.com/three-globe/example/img/earth-dark.jpg'
            )
            .backgroundColor('rgba(0, 0, 0, 0)')
            .showAtmosphere(true)
            .atmosphereColor('#7357e8')
            .atmosphereAltitude(0.15)
            .width(573)
            .height(573)

            // Bengaluru location marker
            .pointsData([
                {
                    lat: 12.9716,
                    lng: 77.5946,
                    name: 'Bengaluru, India'
                }
            ])
            .pointLat('lat')
            .pointLng('lng')
            .pointColor(() => '#ff5757')
            .pointAltitude(0.02)
            .pointRadius(0.6)
            .pointLabel('name');

        globe.renderer().setPixelRatio(2);
        globe.pointOfView(
            { lat: 12.9716, lng: 77.5946, altitude: 2.5 },
            1000
        );

        globe.controls().autoRotate = false;

        return () => {
            globe._destructor();
            container.replaceChildren();
        };
    }, []);

    return (
        <section className="my-special-place relative flex w-full flex-col items-start justify-center gap-[15px] overflow-visible">
            <h4 className="my-special-place-title m-0 text-[20px] leading-6 font-bold lg:text-[24px] lg:leading-[33px]">
                My Special Place.
            </h4>

            <div className="my-special-place-globe relative flex h-[250px] w-full flex-none flex-col items-center justify-center overflow-hidden rounded-[20px] bg-neutral-b8">
                <div className="my-special-place-globe-container absolute bottom-[-250px] left-1/2 z-[1] h-[573px] w-[573px] -translate-x-1/2" ref={globeRef} />
            </div>
        </section>
    );
}

export default MySpecialPlace;
