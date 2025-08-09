import React from 'react'
import pro from '../Food_Assets/assets/promotion/pro.png'

function Section4() {
  return (
    <>
    <section className="promotion">
        <div className="container my-5">
            <div class="row">
                <div class="col-lg-6 col-md-6 col-12">
                    <img src={pro} className="img-fluid h-100 w-100" alt="" />
                </div>
                <div class="col-lg-6 col-md-6 col-12 align-self-center">
                    <h1 className="py-3">Nothing brings people <br /> together like a good<br /> burger</h1>
                    <p className="pb-3 fs-5">Semper lacus cursus porta primis ligula risus tempus and
                        sagittis ipsum mauris lectus laoreet purus ipsum tempor enim
                        ipsum porta justo integer ultrice aligula lectus aenean magna
                        and pulvinar purus at pretium gravida</p>
                    <ul>
                        <li className="pb-2 fs-5">Fringilla risus, luctus mauris orci auctor purus euismod
                    pretium purus pretium ligula rutrum tempor sapien</li>
                        <li className="pb-2 fs-5">Quaerat sodales sapien euismod purus blandit</li>
                        <li className="pb-2 fs-5">Nemo ipsam egestas volute turpis dolores ut aliquam quaerat
                    sodales sapien undo pretium a purus mauris</li>
                    </ul>
                </div>
            </div>
        </div>

    </section>

    <section class="bg_parallax_scroll">
    </section>
    </>
  )
}

export default Section4