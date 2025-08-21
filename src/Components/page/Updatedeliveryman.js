import React from "react";
import "../sidebar.css";
import Header from "../Header";
import swal from "sweetalert";
import { Link } from "react-router-dom";
import Sidebarr from "../Sidebar";

const Updatedeliveryman = () => {
  let deleteproducts = () => {
    swal({
      title: "Are you sure?",
      text: "Are you sure that you want to delete this banner?",
      icon: "success",
      dangerMode: true,
    });
  };
  return (
    <div>
    {/* <Header /> */}
    <div
      className="container row" style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}
      
    >
      <div className="col-lg-3 col-md-4" >
        {/* <Sidebarr /> */}
      </div>

      <div
        className="col-lg-9 col-md-8"
        style={{  marginTop: "94px" }}
      >
         <div className="mt-3 mb-5">
          <h2 className="h1 mb-0 text-capitalize d-flex align-items-center gap-2">
            <img src="https://6valley.6amtech.com/public/assets/back-end/img/deliveryman.png" width={20} alt="" />
            Update Deliveryman
          </h2>
        </div>
        <div className="row">
          <div className="col-12 mb-3">
            <form >
              <input type="hidden" name="_token" defaultValue="5201ifIgVXHshEaS9xR5L76fdJ1eBw8H5dYCuDvv" autoComplete="off" /> <div className="card">
                <div className="card-body">
                  <h5 className="mb-0 page-header-title d-flex align-items-center gap-2 border-bottom pb-3 mb-3">
                  <i class="fa fa-user" aria-hidden="true"></i>
                    General Information
                  </h5>
                  <div className="row">
                    <div className="col-md-6 col-12">
                      <div className="form-group">
                        <label className="title-color d-flex">First Name</label>
                        <input type="text" defaultValue="Will" name="f_name" className="form-control" placeholder="New delivery man" required />
                      </div>
                      <div className="form-group">
                        <label className="title-color d-flex">Last Name</label>
                        <input type="text" defaultValue="Smith" name="l_name" className="form-control" placeholder="Last Name" required />
                      </div>
                      <div className="form-group">
                        <label className="title-color d-flex" htmlFor="exampleFormControlInput1">Phone</label>
                        <div className="input-group mb-3">
                          <div className="input-group-prepend">
                            <select className="js-example-basic-multiple js-states js-example-responsive form-control select2-hidden-accessible" name="country_code" id="colors-selector" required tabIndex={-1} aria-hidden="true" data-select2-id="colors-selector">
                              <option value={44}>UK (+44)</option>
                              <option value={1}>USA (+1)</option>
                              <option value={213}>Algeria (+213)</option>
                              <option value={376}>Andorra (+376)</option>
                              <option value={244}>Angola (+244)</option>
                              <option value={1264}>Anguilla (+1264)</option>
                              <option value={1268}>Antigua &amp; Barbuda (+1268)</option>
                              <option value={54}>Argentina (+54)</option>
                              <option value={374}>Armenia (+374)</option>
                              <option value={297}>Aruba (+297)</option>
                              <option value={61}>Australia (+61)</option>
                              <option value={43}>Austria (+43)</option>
                              <option value={994}>Azerbaijan (+994)</option>
                              <option value={1242}>Bahamas (+1242)</option>
                              <option value={973}>Bahrain (+973)</option>
                              <option value={880} selected data-select2-id={217}>Bangladesh (+880)</option>
                              <option value={1246}>Barbados (+1246)</option>
                              <option value={375}>Belarus (+375)</option>
                              <option value={32}>Belgium (+32)</option>
                              <option value={501}>Belize (+501)</option>
                              <option value={229}>Benin (+229)</option>
                              <option value={1441}>Bermuda (+1441)</option>
                              <option value={975}>Bhutan (+975)</option>
                              <option value={591}>Bolivia (+591)</option>
                              <option value={387}>Bosnia Herzegovina (+387)</option>
                              <option value={267}>Botswana (+267)</option>
                              <option value={55}>Brazil (+55)</option>
                              <option value={673}>Brunei (+673)</option>
                              <option value={359}>Bulgaria (+359)</option>
                              <option value={226}>Burkina Faso (+226)</option>
                              <option value={257}>Burundi (+257)</option>
                              <option value={855}>Cambodia (+855)</option>
                              <option value={237}>Cameroon (+237)</option>
                              <option value={1}>Canada (+1)</option>
                              <option value={238}>Cape Verde Islands (+238)</option>
                              <option value={1345}>Cayman Islands (+1345)</option>
                              <option value={236}>Central African Republic (+236)</option>
                              <option value={56}>Chile (+56)</option>
                              <option value={86}>China (+86)</option>
                              <option value={57}>Colombia (+57)</option>
                              <option value={269}>Comoros (+269)</option>
                              <option value={242}>Congo (+242)</option>
                              <option value={682}>Cook Islands (+682)</option>
                              <option value={225}>COTE D'IVOIRE (+225)</option>
                              <option value={506}>Costa Rica (+506)</option>
                              <option value={385}>Croatia (+385)</option>
                              <option value={53}>Cuba (+53)</option>
                              <option value={90392}>Cyprus North (+90392)</option>
                              <option value={357}>Cyprus South (+357)</option>
                              <option value={42}>Czech Republic (+42)</option>
                              <option value={45}>Denmark (+45)</option>
                              <option value={253}>Djibouti (+253)</option>
                              <option value={1767}>Dominica (+1767)</option>
                              <option value={1809}>Dominican Republic (+1809)</option>
                              <option value={593}>Ecuador (+593)</option>
                              <option value={20}>Egypt (+20)</option>
                              <option value={503}>El Salvador (+503)</option>
                              <option value={240}>Equatorial Guinea (+240)</option>
                              <option value={291}>Eritrea (+291)</option>
                              <option value={372}>Estonia (+372)</option>
                              <option value={251}>Ethiopia (+251)</option>
                              <option value={500}>Falkland Islands (+500)</option>
                              <option value={298}>Faroe Islands (+298)</option>
                              <option value={679}>Fiji (+679)</option>
                              <option value={358}>Finland (+358)</option>
                              <option value={33}>France (+33)</option>
                              <option value={594}>French Guiana (+594)</option>
                              <option value={689}>French Polynesia (+689)</option>
                              <option value={241}>Gabon (+241)</option>
                              <option value={220}>Gambia (+220)</option>
                              <option value={7880}>Georgia (+7880)</option>
                              <option value={49}>Germany (+49)</option>
                              <option value={233}>Ghana (+233)</option>
                              <option value={350}>Gibraltar (+350)</option>
                              <option value={30}>Greece (+30)</option>
                              <option value={299}>Greenland (+299)</option>
                              <option value={1473}>Grenada (+1473)</option>
                              <option value={590}>Guadeloupe (+590)</option>
                              <option value={671}>Guam (+671)</option>
                              <option value={502}>Guatemala (+502)</option>
                              <option value={224}>Guinea (+224)</option>
                              <option value={245}>Guinea - Bissau (+245)</option>
                              <option value={592}>Guyana (+592)</option>
                              <option value={509}>Haiti (+509)</option>
                              <option value={504}>Honduras (+504)</option>
                              <option value={852}>Hong Kong (+852)</option>
                              <option value={36}>Hungary (+36)</option>
                              <option value={354}>Iceland (+354)</option>
                              <option value={91}>India (+91)</option>
                              <option value={62}>Indonesia (+62)</option>
                              <option value={98}>Iran (+98)</option>
                              <option value={964}>Iraq (+964)</option>
                              <option value={353}>Ireland (+353)</option>
                              <option value={972}>Israel (+972)</option>
                              <option value={39}>Italy (+39)</option>
                              <option value={1876}>Jamaica (+1876)</option>
                              <option value={81}>Japan (+81)</option>
                              <option value={962}>Jordan (+962)</option>
                              <option value={7}>Kazakhstan (+7)</option>
                              <option value={254}>Kenya (+254)</option>
                              <option value={686}>Kiribati (+686)</option>
                              <option value={850}>Korea North (+850)</option>
                              <option value={82}>Korea South (+82)</option>
                              <option value={965}>Kuwait (+965)</option>
                              <option value={996}>Kyrgyzstan (+996)</option>
                              <option value={856}>Laos (+856)</option>
                              <option value={371}>Latvia (+371)</option>
                              <option value={961}>Lebanon (+961)</option>
                              <option value={266}>Lesotho (+266)</option>
                              <option value={231}>Liberia (+231)</option>
                              <option value={218}>Libya (+218)</option>
                              <option value={417}>Liechtenstein (+417)</option>
                              <option value={370}>Lithuania (+370)</option>
                              <option value={352}>Luxembourg (+352)</option>
                              <option value={853}>Macao (+853)</option>
                              <option value={389}>Macedonia (+389)</option>
                              <option value={261}>Madagascar (+261)</option>
                              <option value={265}>Malawi (+265)</option>
                              <option value={60}>Malaysia (+60)</option>
                              <option value={960}>Maldives (+960)</option>
                              <option value={223}>Mali (+223)</option>
                              <option value={356}>Malta (+356)</option>
                              <option value={692}>Marshall Islands (+692)</option>
                              <option value={596}>Martinique (+596)</option>
                              <option value={222}>Mauritania (+222)</option>
                              <option value={269}>Mayotte (+269)</option>
                              <option value={52}>Mexico (+52)</option>
                              <option value={691}>Micronesia (+691)</option>
                              <option value={373}>Moldova (+373)</option>
                              <option value={377}>Monaco (+377)</option>
                              <option value={1664}>Montserrat (+1664)</option>
                              <option value={212}>Morocco (+212)</option>
                              <option value={258}>Mozambique (+258)</option>
                              <option value={95}>Myanmar (+95)</option>
                              <option value={264}>Namibia (+264)</option>
                              <option value={674}>Nauru (+674)</option>
                              <option value={977}>Nepal (+977)</option>
                              <option value={31}>Netherlands (+31)</option>
                              <option value={687}>New Caledonia (+687)</option>
                              <option value={64}>New Zealand (+64)</option>
                              <option value={505}>Nicaragua (+505)</option>
                              <option value={227}>Niger (+227)</option>
                              <option value={234}>Nigeria (+234)</option>
                              <option value={683}>Niue (+683)</option>
                              <option value={672}>Norfolk Islands (+672)</option>
                              <option value={670}>Northern Marianas (+670)</option>
                              <option value={47}>Norway (+47)</option>
                              <option value={968}>Oman (+968)</option>
                              <option value={92}>Pakistan (+92)</option>
                              <option value={680}>Palau (+680)</option>
                              <option value={507}>Panama (+507)</option>
                              <option value={675}>Papua New Guinea (+675)</option>
                              <option value={595}>Paraguay (+595)</option>
                              <option value={51}>Peru (+51)</option>
                              <option value={63}>Philippines (+63)</option>
                              <option value={48}>Poland (+48)</option>
                              <option value={351}>Portugal (+351)</option>
                              <option value={974}>Qatar (+974)</option>
                              <option value={262}>Reunion (+262)</option>
                              <option value={40}>Romania (+40)</option>
                              <option value={7}>Russia (+7)</option>
                              <option value={250}>Rwanda (+250)</option>
                              <option value={378}>San Marino (+378)</option>
                              <option value={239}>Sao Tome &amp; Principe (+239)</option>
                              <option value={966}>Saudi Arabia (+966)</option>
                              <option value={221}>Senegal (+221)</option>
                              <option value={381}>Serbia (+381)</option>
                              <option value={248}>Seychelles (+248)</option>
                              <option value={232}>Sierra Leone (+232)</option>
                              <option value={65}>Singapore (+65)</option>
                              <option value={421}>Slovak Republic (+421)</option>
                              <option value={386}>Slovenia (+386)</option>
                              <option value={677}>Solomon Islands (+677)</option>
                              <option value={252}>Somalia (+252)</option>
                              <option value={27}>South Africa (+27)</option>
                              <option value={34}>Spain (+34)</option>
                              <option value={94}>Sri Lanka (+94)</option>
                              <option value={290}>St. Helena (+290)</option>
                              <option value={1869}>St. Kitts (+1869)</option>
                              <option value={1758}>St. Lucia (+1758)</option>
                              <option value={249}>Sudan (+249)</option>
                              <option value={597}>Suriname (+597)</option>
                              <option value={268}>Swaziland (+268)</option>
                              <option value={46}>Sweden (+46)</option>
                              <option value={41}>Switzerland (+41)</option>
                              <option value={963}>Syria (+963)</option>
                              <option value={886}>Taiwan (+886)</option>
                              <option value={7}>Tajikstan (+7)</option>
                              <option value={66}>Thailand (+66)</option>
                              <option value={228}>Togo (+228)</option>
                              <option value={676}>Tonga (+676)</option>
                              <option value={1868}>Trinidad &amp; Tobago (+1868)</option>
                              <option value={216}>Tunisia (+216)</option>
                              <option value={90}>Turkey (+90)</option>
                              <option value={7}>Turkmenistan (+7)</option>
                              <option value={993}>Turkmenistan (+993)</option>
                              <option value={1649}>Turks &amp; Caicos Islands (+1649)</option>
                              <option value={688}>Tuvalu (+688)</option>
                              <option value={256}>Uganda (+256)</option>
                              <option value={380}>Ukraine (+380)</option>
                              <option value={971}>United Arab Emirates (+971)</option>
                              <option value={598}>Uruguay (+598)</option>
                              <option value={7}>Uzbekistan (+7)</option>
                              <option value={678}>Vanuatu (+678)</option>
                              <option value={379}>Vatican City (+379)</option>
                              <option value={58}>Venezuela (+58)</option>
                              <option value={84}>Vietnam (+84)</option>
                              <option value={1284}>Virgin Islands - British (+1284)</option>
                              <option value={1340}>Virgin Islands - US (+1340)</option>
                              <option value={681}>Wallis &amp; Futuna (+681)</option>
                              <option value={969}>Yemen (North)(+969)</option>
                              <option value={967}>Yemen (South)(+967)</option>
                              <option value={260}>Zambia (+260)</option>
                              <option value={263}>Zimbabwe (+263)</option>
                            </select><span className="select2 select2-container select2-container--default" dir="ltr" data-select2-id={216} style={{width: '131.007px'}}><span className="selection"><span className="select2-selection select2-selection--single" role="combobox" aria-haspopup="true" aria-expanded="false" tabIndex={0} aria-disabled="false" aria-labelledby="select2-colors-selector-container"><span className="select2-selection__rendered" id="select2-colors-selector-container" role="textbox" aria-readonly="true" title="Bangladesh (+880)">Bangladesh (+880)</span><span className="select2-selection__arrow" role="presentation"><b role="presentation" /></span></span></span><span className="dropdown-wrapper" aria-hidden="true" /></span>
                          </div>
                          <input type="text" name="phone" defaultValue={1234567890} className="form-control" placeholder="Ex : 017********" required />
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-12">
                      <div className="form-group">
                        <label className="title-color d-flex">Identity Type</label>
                        <select name="identity_type" className="form-control">
                          <option value="passport">
                            Passport
                          </option>
                          <option value="driving_license">
                            Driving License
                          </option>
                          <option value="nid" selected>Nid
                          </option>
                          <option value="company_id">
                            Company ID
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="title-color d-flex">Identity Number</label>
                        <input type="text" name="identity_number" defaultValue={1223445678} className="form-control" placeholder="Ex : DH-23434-LS" required />
                      </div>
                      <div className="form-group">
                        <label className="title-color d-flex">Address</label>
                        <textarea name="address" className="form-control" id="address" rows={1} placeholder="Address" defaultValue={"Los Irac"} />
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6 col-12">
                      <div className="form-group">
                        <div className="d-flex mb-2 gap-2 align-items-center">
                          <label className="title-color mb-0">Deliveryman image</label>
                          <span className="text-info">* ( Ratio 1:1 )</span>
                        </div>
                        <div className="form-group">
                          <div className="custom-file">
                            <input type="file" name="image" id="customFileEg1" className="custom-file-input" accept=".jpg, .png, .jpeg, .gif, .bmp, .tif, .tiff|image/*" />
                            <label className="custom-file-label" htmlFor="customFileEg1">Choose File</label>
                          </div>
                        </div>
                        <div className="mt-4 text-center">
                          <img className="upload-img-view" id="viewer" src="https://6valley.6amtech.com/storage/app/public/delivery-man/2022-11-20-6379f432228b8.png" alt="" />
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-12">
                      <div className="form-group">
                        <label className="title-color d-flex">Identity image</label>
                        <div>
                          <div className="row" id="coba">
                            <div className="col-md-4 mb-3">
                              <img height={150} alt="" src="https://6valley.6amtech.com/storage/app/public/delivery-man/2022-11-20-6379f43221714.png" />
                            </div>
                            <div className="col-6 spartan_item_wrapper" data-spartanindexrow={0} style={{marginBottom : '20px'}}><div style={{position: 'relative'}}><div className="spartan_item_loader" data-spartanindexloader={0} style={{position: 'absolute', width: '100%', height: '248px', background: 'rgba(255,255,255, 0.7)', zIndex: 22, textAlign: 'center', alignItems: 'center', margin: 'auto', justifyContent: 'center', flexDirection: 'column', display : 'none', fontSize : '1.7em', color: '#CECECE'}}><i className="fas fa-sync fa-spin" /></div><label className="file_upload" style={{width: '100%', height: '248px', border: '2px dashed #ddd', borderRadius: '3px', cursor: 'pointer', textAlign: 'center', overflow: 'hidden', padding: '5px', marginTop: '5px', marginBottom : '5px', position : 'relative', display: 'flex', alignItems: 'center', margin: 'auto', justifyContent: 'center', flexDirection: 'column'}}><a href="javascript:void(0)" data-spartanindexremove={0} style={{position: 'absolute !important', right : '3px', top: '3px', display : 'none', background : 'transparent', borderRadius: '3px', width: '30px', height: '30px', lineHeight : '30px', textAlign: 'center', textDecoration : 'none', color : '#ff0700'}} className="spartan_remove_row"><i className="tio-add-to-trash" /></a><img style={{width: '100%', margin: '0 auto', verticalAlign: 'middle'}} data-spartanindexi={0} src="https://6valley.6amtech.com/public/assets/back-end/img/400x400/img2.jpg" className="spartan_image_placeholder" /> <p data-spartanlbldropfile={0} style={{color : '#5FAAE1', display: 'none', width : 'auto'}}>Drop Here</p><img style={{width: '100%', verticalAlign: 'middle', display: 'none'}} className="img_" data-spartanindeximage={0} /><input className="form-control spartan_image_input" accept="image/*" data-spartanindexinput={0} style={{display : 'none'}} name="identity_image[]" type="file" /></label> </div></div></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card mt-3">
                <div className="card-body">
                  <h5 className="mb-0 page-header-title d-flex align-items-center gap-2 border-bottom pb-3 mb-3">
                  <i class="fa fa-user" aria-hidden="true"></i>
                    Account Information
                  </h5>
                  <div className="row">
                    <div className="col-md-4">
                      <div className="form-group">
                        <label className="title-color d-flex">Email</label>
                        <input type="email" defaultValue="willsmith@gmail.com" name="email" className="form-control" placeholder="Ex : email@example.com" required />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label className="title-color d-flex">Password</label>
                        <input type="text" name="password" className="form-control" placeholder="Ex : Password" />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label className="title-color d-flex">Confirm password</label>
                        <input type="text" name="confirm_password" className="form-control" placeholder="Ex : Password" />
                      </div>
                    </div>
                  </div>
                  <div className="d-flex gap-3 justify-content-end">
                    <button type="reset" id="reset" className="btn btn-secondary px-4">Reset</button>
                    <button type="submit" className="btn btn--primary px-4">Submit</button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
        </div>
      </div>
    
  );
};

export default Updatedeliveryman;











