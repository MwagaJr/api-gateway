<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RequestLog extends Model
{
    protected $fillable = [
        'method',
        'url',
        'headers',
        'body',
        'response',
        'status_code',
        'duration',
    ];

    protected $casts = [
        'headers'  => 'array',
        'body'     => 'array',
        'response' => 'array',
    ];
}
