package br.com.jose.cadcolecionador.endpoint;

import java.util.List;

import javax.inject.Inject;
import javax.ws.rs.Consumes;
import javax.ws.rs.DELETE;
import javax.ws.rs.GET;
import javax.ws.rs.POST;
import javax.ws.rs.PUT;
import javax.ws.rs.Path;
import javax.ws.rs.PathParam;
import javax.ws.rs.Produces;
import javax.ws.rs.QueryParam;
import javax.ws.rs.core.MediaType;

import br.com.jose.cadcolecionador.business.ColecionadorBss;
import br.com.jose.cadcolecionador.models.Colecionador;

@Path("/colecionador")
@Consumes(MediaType.APPLICATION_JSON)
@Produces(MediaType.APPLICATION_JSON)
public class ColecionadorEP {

	@Inject
	private ColecionadorBss colecionadorBss;

	@GET
	public List<Colecionador> getList() {
		return colecionadorBss.getList();

	}

	@POST
	public Colecionador create(Colecionador colecionador) {
		Colecionador col = colecionadorBss.getEntity(colecionador.getCpf());
		if (col != null) {
			return null;
		} else {
			colecionadorBss.create(colecionador);
			return colecionador;

		}
	}

	@PUT
	public Colecionador update(Colecionador colecionador) {
		colecionadorBss.update(colecionador);
		return colecionador;
	}

	@DELETE
	@Path("/{cpf}")
	public void delete(@PathParam("cpf") String cpf) {
		colecionadorBss.delete(cpf);
	}

	@GET
	@Path("/buscar")
	public List<Colecionador> pesquisar(@QueryParam("cpf") String cpf, @QueryParam("nome") String nome) {

		colecionadorBss.pesquisar(cpf, nome);

		return colecionadorBss.pesquisar(cpf, nome);
	}

}
