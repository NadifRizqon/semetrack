<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Course extends Model
{
    protected $fillable = [
        'user_id',
        'name',
        'day',
        'period_start',
        'period_end',
        'time_start',
        'time_end',
        'room',
        'lecturer',
        'total_weeks',
        'accent_color',
    ];

    protected $casts = [
        'user_id' => 'integer',
        'period_start' => 'integer',
        'period_end' => 'integer',
        'total_weeks' => 'integer',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function attendances(): HasMany
    {
        return $this->hasMany(Attendance::class)->orderBy('week');
    }
}