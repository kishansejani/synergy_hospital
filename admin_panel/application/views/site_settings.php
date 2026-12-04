<?php $ok = $this->session->flashdata('ss_success'); ?>
<div class="row">
    <div class="col-12">
        <div class="card">
            <div class="card-body">
                <form action="<?php echo base_url('site-settings/update'); ?>" method="post">
                    <div class="mb-3">
                        <label class="form-label fw-bold" for="appointment_note">Appointment note</label>
                        <textarea name="appointment_note" id="appointment_note" rows="7" class="form-control" maxlength="2000" placeholder="Note shown to every patient who books a doctor's appointment"><?php echo htmlspecialchars($appointment_note); ?></textarea>
                        <small class="text-muted">
                            Shown on the website under the Book Appointment form, on the success message and inside the
                            confirmation e-mail sent to the patient. Leave empty to hide the note. Plain text, new lines are kept.
                        </small>
                    </div>
                    <button type="submit" class="btn btn-primary waves-effect waves-light"><i class="mdi mdi-check me-1"></i>Save</button>
                </form>
            </div>
        </div>
    </div>
</div>

<?php $this->load->view('includes/footer'); ?>
<?php if ($ok): ?><script>showToast('success', <?php echo json_encode(htmlspecialchars($ok)); ?>);</script><?php endif; ?>
</body>
</html>
