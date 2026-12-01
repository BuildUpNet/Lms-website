-- Create missing employee_duty_schedule_days table

CREATE TABLE IF NOT EXISTS employee_duty_schedule_days (
    id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    schedule_id   INT UNSIGNED NOT NULL,
    day_of_week   TINYINT UNSIGNED NOT NULL COMMENT '1=Monday … 7=Sunday',
    start_time    TIME NOT NULL,
    end_time      TIME NOT NULL,
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    UNIQUE KEY uq_schedule_day (schedule_id, day_of_week),

    CONSTRAINT fk_edd_schedule
        FOREIGN KEY (schedule_id)
        REFERENCES employee_duty_schedules (id)
        ON DELETE CASCADE
);
