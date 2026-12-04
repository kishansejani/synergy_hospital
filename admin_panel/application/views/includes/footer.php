</div> 
        </div>  
        <footer class="footer">
            <div class="container-fluid">
                <div class="row align-items-center footer-bottom-part">
                    <div class="col-sm-6">
                        Copyright © <script>document.write(new Date().getFullYear())</script> | All Rights Reserved.
                    </div>
                    <div class="col-sm-6">
                        <div class="text-sm-end d-none d-sm-block">
                            Contact Us :  <a href="https://vinayakwebtech.com/" target="_blank" class="text-muted">Vinayak Webetch</a> <a href="tel:+91 90336 22526" class="text-muted">+91 90336 22526</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer> 
        <div class="progress-wrap" id="progress-scroll">
            <svg class="progress-circle" width="100%" height="100%" viewBox="-1 -1 102 102">
              <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
            </svg>
        </div> 
    </div>  
</div>  
<script src="<?php echo base_url(); ?>assets/libs/bootstrap/js/bootstrap.bundle.min.js"></script> 
<script src="<?php echo base_url(); ?>assets/libs/jquery/jquery.min.js"></script> 
<script src="<?php echo base_url(); ?>assets/libs/metismenu/metisMenu.min.js"></script> 
<script src="<?php echo base_url(); ?>assets/libs/simplebar/simplebar.min.js"></script>
<script src="<?php echo base_url(); ?>assets/libs/eva-icons/eva.min.js"></script> 
<script src="<?php echo base_url(); ?>assets/js/scroll-top.init.js"></script> 
<script src="<?php echo base_url(); ?>assets/libs/datatables.net/js/dataTables.min.js"></script>
<script src="<?php echo base_url(); ?>assets/libs/datatables.net-bs5/js/dataTables.bootstrap5.min.js"></script>
<script src="<?php echo base_url(); ?>assets/js/dropzone-min.js"></script>
<script src="<?php echo base_url(); ?>assets/js/form-file-upload.init.js"></script> 
<script src="<?php echo base_url(); ?>assets/libs/parsleyjs/parsley.min.js"></script> 
<script src="<?php echo base_url(); ?>assets/js/forms/form-validation.init.js"></script>
<script src="<?php echo base_url(); ?>assets/libs/sweetalert2/sweetalert2.min.js"></script>
<script src="<?php echo base_url(); ?>assets/js/ui/sweet-alerts.init.js"></script>
<script src="<?php echo base_url(); ?>assets/js/app.js"></script> 
<?php
if (isset($extra_js) && is_array($extra_js) && count($extra_js) > 0) {
    foreach ($extra_js as $js) {
        echo '<script src="' . base_url() . 'assets/js/custom/' . $js . '.js" ></script>';
    }
}
?>
<script>
/* Same toast the Slider / Doctors pages use (top bar): showToast('success'|'error', 'message') */
window.showToast = function (type, msg) {
    var ok = (type !== 'error');
    var $show = jQuery('#page-topbar .alert-' + (ok ? 'success' : 'danger'));
    var $hide = jQuery('#page-topbar .alert-' + (ok ? 'danger' : 'success'));
    $hide.stop(true, true).hide();
    $show.find(ok ? '.alert-success-msg' : '.alert-danger-msg').html(msg);
    $show.stop(true, true).css('display', 'flex').hide().fadeIn(150);
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(function () { $show.fadeOut(500); }, 5000);
};
</script>
