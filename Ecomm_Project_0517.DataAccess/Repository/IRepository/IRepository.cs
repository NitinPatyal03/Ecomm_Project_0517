using System.Linq.Expressions;

namespace Ecomm_Project_0517.DataAccess.Repository.IRepository
{
    public interface IRepository<T> where T : class
    {
        void Add(T entity); //save
        void Update(T entity);
        void Remove(int id);
        void Remove(T entity);

        T Get(int id);

        IEnumerable<T> GetAll(
            Expression<Func<T, bool>>? filter = null, //filter
            Func<IQueryable<T>, IOrderedQueryable<T>>? orderBy = null,
            string? includeProperties = null
        );

        T FirstOrDefault(
            Expression<Func<T, bool>>? filter = null,
            string? includeProperties = null
        );
        void RemoveRange(IEnumerable<T> entity);
    }
}
