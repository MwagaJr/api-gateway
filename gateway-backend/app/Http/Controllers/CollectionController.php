<?php

namespace App\Http\Controllers;

use App\Models\Collection;
use Illuminate\Http\Request;

class CollectionController extends Controller
{
    /**
     * Save a request so it can be loaded again from the sidebar.
     */
    public function save(Request $request)
    {
        $data = $request->validate([
            'name'         => 'required|string|max:255',
            'method'       => 'required|string|in:GET,POST,PUT,PATCH,DELETE',
            'url'          => 'required|string|max:2048',
            'headers'      => 'nullable|array',
            'query_params' => 'nullable|array',
            'body'         => 'nullable|array',
        ]);

        $collection = Collection::create($data);

        return response()->json($collection, 201);
    }

    /**
     * List saved requests, newest first.
     */
    public function index()
    {
        return response()->json(Collection::latest()->get());
    }
}
