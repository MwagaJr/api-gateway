<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Collection extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'method',
        'url',
        'headers',
        'query_params',
        'body',
    ];

    protected $casts = [
        'headers'      => 'array',
        'query_params' => 'array',
        'body'         => 'array',
    ];

    public function requests()
    {
        return $this->hasMany(SavedRequest::class);
    }
}
