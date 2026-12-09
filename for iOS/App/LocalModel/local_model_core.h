// The on-device model engine (local_model_core.cpp, llama.cpp) as C functions for Swift
// (App/Native/LocalModels.swift). The same engine as Android's local_model_jni.cpp: each function
// matches one of its JNI functions, with UTF-8 C strings in place of Java byte arrays.
//
// Every returned char * is a malloc'd UTF-8 JSON text; free it with aw_llm_free. An answer with an
// "error" object ({"code", "message"}) is a refusal, as on Android.

#ifndef AW_LOCAL_MODEL_CORE_H
#define AW_LOCAL_MODEL_CORE_H

#include <stdbool.h>
#include <stddef.h>

#ifdef __cplusplus
extern "C" {
#endif

/// root: the canonical (realpath) private model directory, ending in "/agent-data/local-models".
char *aw_llm_initialize(const char *root);

char *aw_llm_status(void);

/// {"model_id", "model_path", "prompt"} → {"prompt_tokens", "model_max_context_tokens", ...}.
char *aw_llm_count_prompt_tokens(const char *request);

/// The generation request as LocalModelBridge.generateInternal completes it. images[i] is an RGB
/// buffer of image_sizes[i] bytes (width × height × 3, at most 512 × 512), described in the same
/// order by request["images"] ({"width", "height", ...}); image_count is 0 for text.
char *aw_llm_generate(const char *request, const unsigned char *const *images, const size_t *image_sizes, size_t image_count);

/// request_id "" cancels everything; another id cancels that request, also before it starts.
void aw_llm_cancel(const char *request_id);

/// Threads a running generation may use from its next batch (0 = no limit).
void aw_llm_limit_threads(int threads);

/// Frees the kept prompt context unless a generation uses it; true when it was freed.
bool aw_llm_release_prompt_cache(void);

/// Cancels, waits for the running generation to stop and frees the model.
void aw_llm_unload(void);

/// {"model_id", "model_path", "texts": [...], "dims", "threads"} → texts.count × dims floats (unit
/// vectors), malloc'd, with *count set to the number of floats; NULL with *error set to a malloc'd
/// message when it cannot.
float *aw_llm_embed(const char *request, size_t *count, char **error);

void aw_llm_embed_unload(void);

void aw_llm_free(void *pointer);

#ifdef __cplusplus
}
#endif

#endif
